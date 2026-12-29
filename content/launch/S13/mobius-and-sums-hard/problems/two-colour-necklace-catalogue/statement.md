**Count all different necklaces over every `r` with `1 ≤ r ≤ a` and `s` with `1 ≤ s ≤ b`, modulo `1000000007`.** A **necklace** is a closed ring of red and blue beads; beads of one colour look the same. It has exactly `r` red and `s` blue beads.

Two necklaces are the same if one can be **turned** along the ring to look like the other. It cannot be flipped, so necklaces that match only after a flip are different.

Write `countNecklaces(a, b)` (in Python and C: `count_necklaces`) that returns this number.
