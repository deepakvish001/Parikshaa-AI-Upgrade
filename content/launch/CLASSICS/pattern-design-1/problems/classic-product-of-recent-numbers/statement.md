At the Holi fair, a stall has a ring game. After every throw, the stall owner writes down the points of that throw. A throw that misses gets `0`. At any time, a child may ask: what do you get if you **multiply** the points of the last `k` throws?

**Answer every question, using only the throws written before it.** Questions and throws come mixed, one after another, and each answer should take the same short time for any `k`.

Write `add(x)`, which notes a throw, and `lastProduct(k)` (in Python and C: `last_product`), which returns the product of the last `k` points.
