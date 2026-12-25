A canal runs in a full ring around a village. Along it lie `n` fields in order, and field `n` is next to field `1`. Field `i` draws `w[i]` units of water.

The village builds exactly `k` gates. They cut the ring into `k` **stretches**, each an unbroken, non-empty run of fields. A stretch may run past field `n` into field `1`. One gate feeds one stretch. If the fields of a stretch draw `S` units together, the **wear** of its gate is `S * S`.

**Find the smallest possible total wear of all `k` gates.**

Write the function `leastWear(n, k, w)` (in Python and C: `least_wear`) that returns it.
