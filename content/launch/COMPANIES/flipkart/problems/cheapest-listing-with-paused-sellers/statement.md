Run `q` commands on an online store of listings, each with a seller and a price. **For every `BUY`, report the listing number and its price, or `-1` if nothing can be bought.**

- `ADD s p`: seller `s` adds a listing with price `p`. Listings are numbered `1, 2, 3, ...` in the order added.
- `PRICE x p`: the price of listing `x` becomes `p`. If `x` is already sold, nothing happens.
- `PAUSE s`: seller `s` is paused. Its listings stay, but nobody can buy them.
- `RESUME s`: seller `s` is open again, with all its unsold listings.
- `BUY`: **sell the cheapest listing that can be bought now.** Among equal prices, take the smallest listing number. It is gone for good.

`PAUSE` on a paused seller and `RESUME` on an open seller change nothing. Every seller is open at the start. A paused seller may still add listings and change prices.

Write the function `runStore(q, kind, a, b)` (in Python and C: `run_store`) that returns one answer for each `BUY`.
