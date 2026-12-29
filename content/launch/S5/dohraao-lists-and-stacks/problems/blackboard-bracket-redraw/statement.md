Find the cheapest way to turn brackets around so that a row of brackets becomes balanced.

A row is **balanced** if every `(` can be matched with a `)` after it, every `)` with a `(` before it, and pairs do not cross: `(())()` is balanced, `())(` is not. You may only turn brackets, not add or remove them:

- turning `(` into `)` takes `a` seconds;
- turning `)` into `(` takes `b` seconds.

There are `t` boards. **For each, print the smallest total time that balances its brackets**, or `-1` if it cannot be done. A balanced board needs `0`.

Write `minRedrawTime(s, a, b)` (in Python and C: `min_redraw_time`) for one board.

All strings together have up to `8 · 10^5` brackets, and an answer can reach `4 · 10^{14}`: use 64-bit integers (`long long` in C++ and C, `long` in Java). Rubbing out `()` again and again is too slow for deep nesting.
