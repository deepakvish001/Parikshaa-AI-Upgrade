A trader makes round garlands. Each garland is a ring of `n` dried spices, and there are `k` kinds of spice, named by the first `k` small letters. A garland can be turned, so two rings that become equal after a turn are the **same garland**. It cannot be flipped over: the reading direction is always clockwise.

There are `p` different lucky words over these letters, called **charms**. For a ring, start at one of its `n` places and read clockwise, one spice after another. If the first letters you read are a charm, this place **carries** that charm. When a charm is longer than the way round the ring, you simply go on reading and pass the same spices again.

The **luck** of a garland is the number of pairs (place, charm) where the place carries the charm. One place can carry several charms, and each pair counts.

**Count the different garlands whose luck is even** (0 is even), modulo `1000000007`.

Write the function `evenGarlands(n, k, charms)` (in Python and C: `even_garlands`) that returns this number.
