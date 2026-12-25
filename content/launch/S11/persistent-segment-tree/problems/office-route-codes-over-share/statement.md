The record offices of a state form a tree. Office `1` is the State Archive. Every other office `i` reports to one office `p[i]`, with `p[i] < i`. Each office `i` stamps its own code `c[i]` on files, and several offices may use the same code.

A file sent from office `u` to office `v` travels along the only route in the tree and is stamped **once by every office on it, both ends included**. So a route with `len` offices gives `len` stamps.

You are asked `q` separate questions `u v k`.

**For every question, find all codes that appear in more than `len / k` of the stamps.** Compare exactly: a code with `m` stamps counts when `m · k > len`.

Write the function `crowdedCodes(n, c, p, q, u, v, k)` (in Python and C: `crowded_codes`) that returns, for every question, the list of these codes in increasing order.
