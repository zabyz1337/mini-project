import express from "express";
import dotenv from "dotenv";
import authRouter from "./routes/auth.js";
import { connectDB } from "./db/index.js";

dotenv.config();

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Hello");
});

app.use("/auth", authRouter);

connectDB()
  .then(() => {
    app.listen(port, () => {
      console.log(`Server is running at http://127.0.0.1:${port}`);
    });
  })
  .catch((error) => {
    console.error("Failed to connect db and start server!", error);
  });