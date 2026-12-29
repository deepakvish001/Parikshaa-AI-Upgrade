`n` goldsmiths stand in a queue. Goldsmith `i` has skill `s` and can add `v` grams of gold work to a crown. Find the best route the crown can take.

A **route** goes to goldsmiths `i1 < i2 < ... < ik`, with `k ≥ 1`: it starts at any one, moves only to later ones (not only the next), and may stop anywhere. A hand-over from `i` to a later `j` is allowed only if all hold:

- the skill does not go down: `s_j ≥ s_i`;
- the giver's limit: `s_j - s_i ≤ r_i`;
- the receiver's limit: `s_j - s_i ≤ d_j`.

Return three numbers:

1. **the largest total gold work of a route**;
2. **the number of routes with this total, modulo `1000000007`** (routes differ if their sets of goldsmiths differ; these are the **best routes**);
3. **the number of goldsmiths who are part of every best route**.

Write the function `bestCrown(n, smith)` (in Python and C: `best_crown`), where each goldsmith is given as `s, r, d, v`, that returns the three numbers.
