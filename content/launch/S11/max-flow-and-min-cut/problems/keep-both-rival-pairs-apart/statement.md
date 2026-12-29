A building has `n` rooms; door `i` joins rooms `u` and `v`, can be walked both ways, and locking it costs `c`. **Find the smallest total cost of doors to lock so that both conditions hold:**

- the troupe in room `a` cannot walk to the troupe in room `b`;
- the troupe in room `x` cannot walk to the troupe in room `y`.

Only these two pairs matter: for example, a walk from `a` to `x` is fine. A locked door counts once, even if it helps with both.

Write the function `cheapestSeparation(n, doors, a, b, x, y)` (in Python and C: `cheapest_separation`).
