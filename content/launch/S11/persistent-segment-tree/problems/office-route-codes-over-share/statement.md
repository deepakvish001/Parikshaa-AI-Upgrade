Offices form a tree: office `1` is the root and every other office `i` reports to `p[i] < i`. Office `i` stamps its code `c[i]`; several offices may use the same code. A file from `u` to `v` is stamped **once by every office on the route, both ends included**, so a route with `len` offices gives `len` stamps.

**For each of the `q` questions `u v k`, find all codes that appear in more than `len / k` of the stamps.** Compare exactly: a code with `m` stamps counts when `m · k > len`.

Write the function `crowdedCodes(n, c, p, q, u, v, k)` (in Python and C: `crowded_codes`) that returns, for every question, the list of these codes in increasing order.
