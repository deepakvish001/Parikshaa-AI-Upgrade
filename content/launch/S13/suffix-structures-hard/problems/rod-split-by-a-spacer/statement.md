**Find the largest possible length of a rod, `|X| + |Y|`.** You have strings `s` and `t` of lowercase letters and a number `g`. A **rod** is `X + Y` such that

- `X + Y` occurs in `s` as consecutive atoms, and
- `X + Z + Y` occurs in `t` as consecutive atoms for some string `Z` of exactly `g` atoms (any letters).

`X` or `Y` may be empty, but the spacer `Z` always lies completely inside `t`.

Write `longestRod(s, t, g)` (in Python and C: `longest_rod`) that returns this length.
