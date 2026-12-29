There are `n` lamps, and each gets a whole level from `1` to `K`; `L(a)` is the level of lamp `a`. There are `m` rules `t a b x y`, with `a` and `b` two different lamps:

- `t = 1`: `L(a) + L(b) ≤ x`;
- `t = 2`: `L(a) + L(b) ≥ x`;
- `t = 3`: `L(a) − L(b) ≤ x` (`x` can be negative);
- `t = 4`: `L(a) ≥ x` **or** `L(b) ≤ y`.

In rules of type 1, 2 and 3, `y` is `0`.

**Find a level for every lamp so that all rules hold.** Return the list of levels. Any valid list is accepted. If there is none, return an empty list (the program prints `NO`).

Write the function `lampLevels(n, K, rules)` (in Python and C: `lamp_levels`).
