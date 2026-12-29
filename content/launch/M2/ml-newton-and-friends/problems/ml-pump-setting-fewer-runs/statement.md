Find a root of `f` in two ways, with exactly the calls the rules allow.

$f(x)$ is the pressure error at setting $x$; a **test run** is one call of `f`. A call of `slope` costs one run too.

**Write two functions.** Both return the newest setting and one word: `found`, `spent` or `flat`.

**`by_chord(f, x0, x1, tol, limit)`** never sees the slope. Run `x0`, then `x1`. Then repeat with the last two settings run:

1. If the newest miss has $|f| \le$ `tol`, stop with `found`.
2. If `limit` runs are used, stop with `spent`.
3. If the last two readings differ by at most $10^{-9}$, stop with `flat`.
4. Draw the line through the last two points and run the setting where it meets 0.

**`by_slope(f, slope, x1, tol, limit)`** runs `x1`, then repeats:

1. If the newest miss has $|f| \le$ `tol`, stop with `found`.
2. If `limit` runs are used, stop with `spent`.
3. Read `slope` at the newest setting; if its size is at most $10^{-9}$, stop with `flat`.
4. If `limit` runs are used now, stop with `spent`.
5. Run the setting where the line through the newest point with this slope meets 0.

`f` and `slope` take and return one number. The surrounding program counts **every call**, prints the count and expects no extra call.
