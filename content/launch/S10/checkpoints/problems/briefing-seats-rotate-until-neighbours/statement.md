Find the fewest whistles after which two cadets sit next to each other.

- A bench has seats `1` to `n`, one cadet on each.
- At each whistle all cadets move **at the same time**: the one on seat `i` goes to `p[i]`. The `p[1..n]` are all different and never change.
- Two cadets are now on seats `a` and `b`. **Next to each other** means their seat numbers differ by exactly 1.

**Find the smallest number of whistles after which they are neighbours.** It may be `0`. If it never happens, answer `-1`.

Write the function `firstWhistle(p, a, b)` (in Python and C: `first_whistle`) that returns this number.
