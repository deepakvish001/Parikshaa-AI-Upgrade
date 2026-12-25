A chemist studies two crystal strands, given as strings `s` and `t` of lowercase letters. She thinks that a rod from the first strand was later split by a **spacer** of exactly `g` atoms in the second strand.

A **rod** is a string `X + Y`, the string `X` followed directly by the string `Y`, such that

- `X + Y` occurs in `s` as consecutive atoms, and
- `X + Z + Y` occurs in `t` as consecutive atoms for some string `Z` of exactly `g` atoms. The atoms of `Z` can be anything.

`X` or `Y` may be empty. But the spacer `Z` always has to lie completely inside `t`.

**Find the largest possible length of a rod, `|X| + |Y|`.**

Write the function `longestRod(s, t, g)` (in Python and C: `longest_rod`) that returns this length.
