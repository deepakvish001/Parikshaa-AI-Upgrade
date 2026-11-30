A nested loop is just a loop whose body contains another loop. The rule that explains everything:

**For each single round of the outer loop, the inner loop runs completely, from its start to its end.**

Example 1 prints a multiplication grid with n rows and m columns. The outer loop picks the row `i`. For that row, the inner loop walks through every column `j` and prints `i * j`. When the inner loop ends, the row is done, so we print a newline. Then the outer loop moves to the next row, and the inner loop starts again from `j = 1`.

For the input `3 4` the output is:

```text
1 2 3 4
2 4 6 8
3 6 9 12
```

Watch the order of `(i, j)`: (1, 1), (1, 2), (1, 3), (1, 4), then (2, 1), (2, 2), and so on. The inner variable changes fast, like the seconds on a clock; the outer one changes slowly, like the minutes.

Three things to notice:

- **Use a different name for each loop.** Here `i` is the row and `j` is the column. If both loops use `i`, they fight over one variable, or one hides the other.
- **The inner loop restarts** at every outer round, because its start, `int j = 1`, runs again each time.
- **Where a line sits matters.** The newline is after the inner loop but inside the outer loop, so it runs once per row. Inside the inner loop it would run once per number.

The `if (j > 1)` prints a space only between two numbers, so no line ends with a space.
