A trekking store packs gear in bags, and a bag can sit inside another bag. Bag `1` is the big outer bag. Every other bag `i` sits directly inside bag `parent[i]`. Bag `i` with nothing inside it weighs `weight[i]` grams.

The **full weight** of a bag is its own weight plus the full weights of all bags directly inside it. A porter must not lift a bag whose full weight is **more than** `limit` grams.

**Count the bags that a porter must not lift.**

Write the function `heavyBags(n, limit, parent, weight)` (in Python and C: `heavy_bags`) that returns this count.
