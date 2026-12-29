Evaluate each line of logic made of `T` (true) and `F` (false).

- `!` (not): written **before** its operand, and can repeat: `!T` is `F`, `!F` is `T`, `!!T` is `T`.
- `&` (and): `T` only if both sides are `T`.
- `^` (xor): `T` if exactly one side is `T`.
- `|` (or): `T` if at least one side is `T`.
- `>` (implies): `a>b` is `F` only when `a` is `T` and `b` is `F`.

Brackets `( )` work as usual. Without them, `!` first, then `&`, then `^`, then `|`, and `>` last. `&`, `^`, `|` go left to right; `>` goes **right to left**: `F>F>F` is `F>(F>F)`, which is `T`.

**For each of `t` lines, print `T` or `F`.**

Write `evaluate(s)` that returns `T` or `F` for one line. Brackets can nest tens of thousands deep: use stacks, not recursion.
