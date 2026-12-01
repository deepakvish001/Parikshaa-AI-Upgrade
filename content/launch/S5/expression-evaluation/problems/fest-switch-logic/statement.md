For the annual fest of St. Xavier's School, Kolkata, the lighting team wires the stage lights with logic boards. Each board is described by one line of switch logic: `T` is a switch that is on (true) and `F` a switch that is off (false). The operators are:

- `!` (not): `!T` is `F`, `!F` is `T`. It is written **before** its operand, and can repeat: `!!T` is `T`.
- `&` (and): `T` only if both sides are `T`.
- `^` (xor): `T` if exactly one side is `T`.
- `|` (or): `T` if at least one side is `T`.
- `>` (implies): `a>b` is `F` only when `a` is `T` and `b` is `F`; in every other case it is `T`.

Brackets `( )` group as usual. Without brackets, `!` is done first, then `&`, then `^`, then `|`, and `>` last. The operators `&`, `^` and `|` go from left to right. `>` goes from **right to left**: `F>F>F` means `F>(F>F)`, which is `T`.

You get `t` lines. **For each line, print `T` if the light is on (the line is true) and `F` if it is off.**

Write a function `evaluate(s)` that returns `T` or `F` for one line. Lines can be long and brackets can be nested tens of thousands of levels deep, so do not use recursion: use stacks.
