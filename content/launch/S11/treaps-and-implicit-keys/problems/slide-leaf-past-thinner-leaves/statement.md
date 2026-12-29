Palm leaves lie in one line, and leaf number `i` from the front has thickness `a_i`. There are four kinds of work:

- `1 p`: slide the leaf at place `p` toward the back. It passes every following leaf that is **strictly thinner** than it, and stops just before the first leaf that is at least as thick, or at the very end. Report its new place.
- `2 l r`: turn the leaves at places `l` to `r` over, so they come in the opposite order.
- `3 p h`: lay a new leaf of thickness `h` right after the first `p` leaves.
- `4 p`: report the thickness of the leaf at place `p`.

**Answer every work of kind `1` and `4`.** Write the function `slideLeaves(a, ops)` (in Python and C: `slide_leaves`) that returns the answers in order.
