Handle adding names and asking for the `k`-th name, in dictionary order, that starts with `p`.

There are `q` events:

- `add s`: a passenger named `s` is put on the chart. Two passengers may have the same name.
- `ask p k`: take the names starting with `p` in dictionary order.

**For each `ask`, print the `k`-th name of that order.** Every passenger has its own place, so a repeated name fills as many places as it has passengers. If there are fewer than `k`, print `-`.

Write the function `chartNames(kinds, words, ks)` (in Python and C: `chart_names`).
