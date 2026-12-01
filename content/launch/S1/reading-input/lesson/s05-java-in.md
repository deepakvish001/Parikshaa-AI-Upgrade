Every Java program in S1 and S2 ends with a small class called `In`. You create it once with `In in = new In();` and then call:

- `in.nextInt()` for an `int`, `in.nextLong()` for a `long`, `in.nextDouble()` for a `double`,
- `in.next()` for one word,
- `in.nextLine()` for the rest of a line.

You do not have to read its inside yet. It reads the input in big blocks with `BufferedReader`, which is much faster than Java's `Scanner` on large inputs, where `Scanner` can cause a Time Limit Exceeded. Stage S3 opens the box line by line.

Inside it you will see the words `IOException` and `try`. They mean only this for now: **reading input can fail** (for example, if the input ended early), and Java wants the code to say what happens then. If your program reads more values than the input has, `In` returns nothing, and the program then stops with an exception. That usually means your reads do not match the input format.
