For every starting shop, find how many shops a collector gets through.

- `n` shops are on a ring road, numbered `1` to `n`; after shop `n` comes shop `1`.
- At shop `i` his bag changes by `money[i]`: positive is cash he picks up, negative is cash he pays out.
- He starts with an empty bag and goes forward, shop by shop.
- If the bag would drop **below zero** at a shop, the round ends there and that shop does not count. A bag with exactly `0` is fine.
- He also stops after one full round of `n` shops.

Write the function `stopsFromEach(n, money)` (in Python and C: `stops_from_each`). **Return the `n` counts, for starts `1, 2, ..., n`.**
