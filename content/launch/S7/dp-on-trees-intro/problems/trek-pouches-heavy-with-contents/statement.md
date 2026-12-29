Count the bags whose weight, with everything inside them, is more than `limit`.

Bags can sit inside other bags. Bag `1` is the big outer bag. Every other bag `i` sits directly inside bag `parent[i]`. Bag `i` with nothing inside it weighs `weight[i]` grams.

The **full weight** of a bag is its own weight plus the full weights of all bags directly inside it.

**Return the number of bags whose full weight is more than `limit` grams.**

Write the function `heavyBags(n, limit, parent, weight)` (in Python and C: `heavy_bags`) that returns this count.
