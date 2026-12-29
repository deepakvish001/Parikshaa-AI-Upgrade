List every way to put `+`, `-` or nothing between the digits of `s` so that the value is `T`.

Writing nothing joins digits into one number: `105` can become `10-5`, `1+0+5` or `105`. Digits keep their order. There is no sign before the first digit. A number may not start with `0` unless it is just `0`: `1+0+5` is fine, `1+05` is not.

**For each card, print every expression whose value is `T`, and then how many there are.**

Order: compare the gaps from left to right; at every gap the choices rank **nothing, then `+`, then `-`**. The expression with the earlier choice at the first differing gap comes first. So `10-5` comes before `1+0+5`.

If none works, print only `0` for that card.

Write a recursive function `build(i, done, last, ...)`, deciding the gap before digit `i`:

- `done` is the sum of finished numbers;
- `last` is the number being written, **with its sign** (for `1-23` after reading `1-2`, `last` is `-2`);
- writing nothing makes `last` one digit longer; `+` or `-` adds `last` to `done` and starts a new number.

Stop a branch early when it cannot reach `T` (the editorial shows a safe test). Write `findExpressions(s, T)` (in Python and C: `find_expressions`) that starts the search and returns the expressions in order.
