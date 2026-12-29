**Count the different garlands whose luck is even** (0 is even), modulo `1000000007`.

- A garland is a ring of `n` spices, with `k` kinds named by the first `k` small letters.
- Two rings that become equal after a turn are the **same garland**. A ring cannot be flipped over: the reading direction is always clockwise.
- There are `p` different words over these letters, called **charms**.
- A place of the ring **carries** a charm if, reading clockwise from that place, the first letters are the charm. When a charm is longer than the ring, go on reading and pass the same spices again.
- The **luck** of a garland is the number of pairs (place, charm) where the place carries the charm. One place can carry several charms, and each pair counts.

Write the function `evenGarlands(n, k, charms)` (in Python and C: `even_garlands`) that returns this number.
