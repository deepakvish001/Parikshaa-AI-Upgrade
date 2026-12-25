An online bazaar holds listings. Each listing is one item with a seller and a price. Sellers can change prices, and a seller can close the shop for a while. The system runs `q` commands:

- `ADD s p`: seller `s` adds a new listing with price `p`. Listings are numbered `1, 2, 3, ...` in the order they are added.
- `PRICE x p`: the price of listing `x` becomes `p`. If listing `x` is already sold, nothing happens.
- `PAUSE s`: seller `s` is paused. Its listings stay, but nobody can buy them.
- `RESUME s`: seller `s` is open again, and all its unsold listings can be bought again.
- `BUY`: **sell the cheapest listing that can be bought now.** Among equal prices, take the smallest listing number. That listing is gone for good.

`PAUSE` on a paused seller and `RESUME` on an open seller change nothing. Every seller is open at the start. A paused seller may still add listings and change prices.

**For every `BUY`, report the listing number and its price, or `-1` if nothing can be bought.**

Write the function `runStore(q, kind, a, b)` (in Python and C: `run_store`) that returns one answer for each `BUY`.
