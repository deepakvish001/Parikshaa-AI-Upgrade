Write `static int visit(int[] box, int t, int c, int f, int a, int b, StringBuilder log)`, which runs one `try`, `catch`, `finally` over a counter `box[0]`, in exactly Java's order. The plan `t c f` says how each part ends.

- `try`: add `T` to `log`, add `a` to `box[0]`. Then `t = 0` ends normally, `t = 1` returns the counter, `t = 2` throws `IllegalStateException`.
- `catch` of that exception: add `C`, multiply `box[0]` by 2. Then `c = 0` ends normally, `c = 1` returns the counter, `c = 2` throws again.
- `finally`: add `F`, add `b` to `box[0]`. If `f = 1`, return the counter.
- After the whole statement: add `A`, add 1 to `box[0]` and return the counter.

The program prints the returned value, or `error` if an exception leaves `visit`, then the final counter and the log.
