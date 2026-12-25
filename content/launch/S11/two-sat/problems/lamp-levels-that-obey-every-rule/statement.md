A stage crew sets `n` lamps. Each lamp gets a whole level from `1` to `K`. Write `L(a)` for the level of lamp `a`.

The lighting plan has `m` rules. Each rule is five numbers `t a b x y`, with `a` and `b` two different lamps:

- `t = 1`: `L(a) + L(b) ≤ x` (one circuit, do not overload it);
- `t = 2`: `L(a) + L(b) ≥ x` (that corner must be bright enough);
- `t = 3`: `L(a) − L(b) ≤ x` (lamp `a` may not outshine lamp `b` by more; `x` can be negative);
- `t = 4`: `L(a) ≥ x` **or** `L(b) ≤ y`.

In rules of type 1, 2 and 3, `y` is `0`.

**Find a level for every lamp so that all rules hold.** Return the list of levels. Any valid list is accepted. If there is none, return an empty list (the program prints `NO`).

Write the function `lampLevels(n, K, rules)` (in Python and C: `lamp_levels`).
