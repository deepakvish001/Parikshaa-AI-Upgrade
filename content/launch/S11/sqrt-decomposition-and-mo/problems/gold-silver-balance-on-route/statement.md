A coin museum has `n` rooms. Room `1` is the entrance, and every other room `i` is joined by a door to its parent room `parent[i]`, so there is exactly one route between any two rooms. Each room shows one coin, with a year `year[i]` and a metal `metal[i]`, which is `G` (gold) or `S` (silver).

A visitor walks the route from room `u` to room `v` and sees the coin of every room on it, `u` and `v` included.

A year is **in balance** on a route when the visitor sees at least one coin of that year there, and as many gold coins of that year as silver ones.

**For each of the `q` routes, find the number of years in balance.**

Write the function `balancedYears(parent, year, metal, routes)` (in Python and C: `balanced_years`) that returns the answers in order.
