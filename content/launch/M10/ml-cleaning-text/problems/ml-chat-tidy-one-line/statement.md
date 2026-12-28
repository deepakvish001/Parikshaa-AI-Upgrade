A society's chat group is full of lines like `Kal  MILTE hain, theek?`. To a computer `Kal` and `kal` are two different words. Before counting anything, every line must be written in one plain way.

**Write `tidy_line(text, marks)`.** `text` is one chat line and `marks` is a string that holds the marks to clean away. Return the line after these steps:

1. Every capital letter becomes a small letter.
2. Every character of `text` that is in `marks` becomes **one space**. A mark that is not in `marks` stays as it is.
3. A run of several spaces becomes one space.
4. Spaces at the start and at the end go away.

If nothing is left, return the empty string.

The program around your function reads the cases, takes off the double quotes around each string and prints your answer inside double quotes.
