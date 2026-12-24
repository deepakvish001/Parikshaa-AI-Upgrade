A district must join its `n` villages by road. It has `m` quotes; quote `u v c` offers to build a two-way road between `u` and `v` for `c` lakh rupees. The district picks the cheapest set of quoted roads that connects every village.

Before work starts, `q` contractors send late offers, each of the same form `u v c`. The district looks at **each offer on its own**: if this one offer were added to the quotes, **by how much would the cheapest total cost go down?**

**Answer this for every offer.** An offer that does not help saves `0`.

Write the function `offerSavings(n, quotes, offers)` (in Python and C: `offer_savings`) that returns the savings in order.
