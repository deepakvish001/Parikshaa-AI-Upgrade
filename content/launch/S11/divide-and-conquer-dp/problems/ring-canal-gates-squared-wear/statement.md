`n` fields lie in a ring, and field `n` is next to field `1`. Field `i` draws `w[i]` units of water.

Exactly `k` gates cut the ring into `k` **stretches**, each an unbroken, non-empty run of fields; a stretch may run past field `n` into field `1`. If the fields of a stretch draw `S` units together, the **wear** of its gate is `S * S`.

**Find the smallest possible total wear of all `k` gates.**

Write the function `leastWear(n, k, w)` (in Python and C: `least_wear`) that returns it.
