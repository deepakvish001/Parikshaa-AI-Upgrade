`n` rooms form a tree: room `1` is the entrance, and every other room `i` is joined to its parent `parent[i]`. Each room has one coin with a year `year[i]` and a metal `metal[i]`, `G` (gold) or `S` (silver).

**For each of the `q` routes from room `u` to room `v`, both included, find the number of years in balance.**

A year is **in balance** on a route when the route has at least one coin of that year, and as many gold coins of that year as silver ones.

Write the function `balancedYears(parent, year, metal, routes)` (in Python and C: `balanced_years`) that returns the answers in order.
