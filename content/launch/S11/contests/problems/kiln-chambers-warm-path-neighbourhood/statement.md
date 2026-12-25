A brick kiln has `n` chambers, numbered `1` to `n`. They are joined by `n - 1` flues so that the chambers form a tree: chamber `i ≥ 2` is joined to chamber `p_i`, where `p_i < i`. All chambers start with heat `0`.

You get `q` operations in order:

- `1 u v x`: hot air runs from chamber `u` to chamber `v`. Every chamber on the path, with both ends, gains `x` heat.
- `2 w`: a brick in chamber `w` **feels** the heat of `w` plus the heat of every chamber joined directly to `w`. Report that total.

**Answer every operation of type 2.**

Write the function `feltHeat(n, parent, ops)` (in Python and C: `felt_heat`) that returns the answers.
