Normalise one chat line such as `Kal  MILTE hain, theek?`, so that `Kal` and `kal` count as one word.

**Write `tidy_line(text, marks)`.** `text` is one line and `marks` a string of the marks to clean away. Apply in order:

1. Every capital letter becomes small.
2. Every character of `text` that is in `marks` becomes **one space**. Marks not in `marks` stay.
3. A run of several spaces becomes one.
4. Spaces at the start and end go away.

Return the line, or the empty string if nothing is left.

The program takes off the double quotes around each string and prints your answer inside double quotes.
