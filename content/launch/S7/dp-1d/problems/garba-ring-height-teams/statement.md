Split a ring of dancers into teams of neighbours so that the total unevenness is as small as possible.

- The heights round the ring are `h[0], h[1], ..., h[n-1]`, and dancer `n-1` stands next to dancer `0`.
- Every team has **at least 2 and at most `k` dancers**, all neighbours in the ring.
- Every dancer joins exactly one team.
- A team may go across the join, for example `n-1` and `0` together.
- The unevenness of a team is its tallest height minus its shortest.

**Return the smallest total unevenness. If the ring cannot be split like this, the answer is `-1`.**

Write the function `leastUneven(h, k)` (in Python and C: `least_uneven`) that returns this total.
