The reservation chart of a train is filled one passenger at a time, and the enquiry desk asks about it in between. `q` things happen:

- `add s`: a passenger with the name `s` is put on the chart. Two passengers may have the same name.
- `ask p k`: take the names on the chart that start with `p`, and put them in dictionary order.

**For each `ask`, print the `k`-th name of that order.** Every passenger has its own place, so a repeated name fills as many places as it has passengers. If there are fewer than `k` such passengers, print `-`.

Write the function `chartNames(kinds, words, ks)` (in Python and C: `chart_names`).
