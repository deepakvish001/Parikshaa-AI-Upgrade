In Class 7B of a school in Indore, Verma sir writes long maths expressions on the blackboards. After the lunch break the monitor finds that someone has wiped the numbers off, and on some boards the brackets that are left look wrong. Only the brackets matter now.

A row of brackets is **balanced** if every `(` can be matched with a `)` after it, every `)` with a `(` before it, and the pairs do not cross. For example `(())()` is balanced, but `())(` is not.

The monitor can **redraw** a bracket to make it face the other way:

- turning a `(` into a `)` takes `a` seconds;
- turning a `)` into a `(` takes `b` seconds.

She cannot add or remove brackets, only turn them.

There are `t` blackboards. **For each board, print the smallest total time that makes its brackets balanced**, or `-1` if no amount of redrawing can do it. A board that is already balanced needs `0` seconds.

Write a function `minRedrawTime(s, a, b)` (in Python and C: `min_redraw_time`) that returns the answer for one board.

All the strings together have up to `8 · 10^5` brackets, and an answer can reach `4 · 10^{14}`: use 64-bit integers (`long long` in C++ and C, `long` in Java). Rubbing out every `()` again and again until none is left is too slow when the brackets are deeply nested.
