At the Ganit Mela of a school in Pune, Ms. Iyer runs a stall called "Hit the Number". Each card has a row of digits `s` and a target `T`. Between two neighbouring digits you may write `+`, write `-`, or write nothing. Writing nothing joins the digits into one bigger number. For example, `105` can become `10-5`, `1+0+5` or `105`.

The digits stay in their order. There is no sign before the first digit, so the first number is never negative. A number may not start with `0` unless it is just `0`: `1+0+5` is fine, but `1+05` is not allowed.

**For each card, print every expression whose value is `T`, and then how many there are.**

Print the expressions in this fixed order. Look at the gaps from left to right. At every gap the choices are ordered **nothing, then `+`, then `-`**. One expression comes before another if, at the first gap where they differ, it has the earlier choice. (So `10-5` comes before `1+0+5`, because at the first gap "nothing" comes before `+`.)

If no expression works, print only `0` for that card.

Write it as a recursive function `build(i, done, last, ...)`. It decides the gap before digit `i`:

- `done` is the sum of the numbers that are already finished;
- `last` is the number being written right now, **with its sign** (for `1-23` after reading `1-2`, `last` is `-2`);
- writing nothing makes `last` one digit longer; `+` or `-` adds `last` to `done` and starts a new number.

Stop a branch early when it cannot reach `T` any more (the editorial shows a safe test). Write `findExpressions(s, T)` (in Python and C: `find_expressions`) that starts the search and returns the expressions in order.
