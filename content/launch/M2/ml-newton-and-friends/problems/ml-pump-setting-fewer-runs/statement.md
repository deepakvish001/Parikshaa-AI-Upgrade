A village pump has a dial. At setting $x$ the pressure is wrong by $f(x)$: 0 is perfect, a plus sign means too much. Nobody knows a formula for $f$. The only way to learn $f(x)$ is a **test run**, and each run takes ten minutes.

There is also a second meter that shows the slope $f'(x)$ at a setting. Using it once costs one test run too. We want to know which way of searching needs fewer runs.

**Write two functions.** Both return the newest setting and one word: `found`, `spent` or `flat`.

**`by_chord(f, x0, x1, tol, limit)`** never sees the slope. First run `x0`, then run `x1`. Then repeat, looking at the last two settings that were run:

1. If the newest miss has $|f| \le$ `tol`, stop with `found`.
2. If `limit` runs have been used, stop with `spent`.
3. If the last two readings differ by at most $10^{-9}$, stop with `flat`.
4. Draw the straight line through the last two points. Run the setting where this line meets 0. It is now the newest setting.

**`by_slope(f, slope, x1, tol, limit)`** starts at `x1` alone. First run `x1`. Then repeat:

1. If the newest miss has $|f| \le$ `tol`, stop with `found`.
2. If `limit` runs have been used, stop with `spent`.
3. Read `slope` at the newest setting. If its size is at most $10^{-9}$, stop with `flat`.
4. If `limit` runs have been used now, stop with `spent`.
5. Run the setting where the straight line through the newest point with this slope meets 0. It is now the newest setting.

`f` and `slope` are functions that take one number and return one number. The program around your functions counts **every call** of them, prints that count, and expects no call that the rules do not ask for.
