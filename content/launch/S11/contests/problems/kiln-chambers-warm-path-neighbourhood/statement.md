`n` chambers, numbered `1` to `n`, form a tree of `n - 1` flues: chamber `i ≥ 2` is joined to chamber `p_i`, where `p_i < i`. All start with heat `0`. `q` operations come in order:

- `1 u v x`: every chamber on the path from `u` to `v`, both ends included, gains `x` heat.
- `2 w`: report what chamber `w` **feels**: the heat of `w` plus the heat of every chamber joined directly to `w`.

**Answer every operation of type 2.**

Write the function `feltHeat(n, parent, ops)` (in Python and C: `felt_heat`) that returns the answers.
