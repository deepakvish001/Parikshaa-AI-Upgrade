A drama festival uses a school building with `n` rooms. Door `i` joins rooms `u` and `v` and can be walked both ways. Locking it costs `c`.

Two quarrels are going on. The troupe in room `a` must not be able to walk to the troupe in room `b`. Also, the troupe in room `x` must not be able to walk to the troupe in room `y`. Only these two pairs matter: for example, a walk from `a` to `x` is fine.

**Find the smallest total cost of doors to lock so that both conditions hold.** A locked door counts once, even if it helps with both quarrels.

Write the function `cheapestSeparation(n, doors, a, b, x, y)` (in Python and C: `cheapest_separation`).
