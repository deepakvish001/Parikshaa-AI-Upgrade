**For each late offer on its own, find by how much the cheapest total cost of joining all villages would go down.** An offer that does not help saves `0`.

- There are `n` villages and `m` quotes. Quote `u v c` offers a two-way road between `u` and `v` for `c` lakh rupees.
- The district picks the cheapest set of quoted roads that connects every village.
- Then come `q` late offers of the same form `u v c`. Each is added to the quotes alone.

Write `offerSavings(n, quotes, offers)` (in Python and C: `offer_savings`) that returns the savings in order.
