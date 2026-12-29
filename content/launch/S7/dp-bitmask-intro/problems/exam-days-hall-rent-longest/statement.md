Place every exam paper on some day so that the total hall rent is as small as possible.

- There are `n` papers. Paper `i` lasts `len[i]` minutes.
- There are `m` clashing pairs: the two papers of a pair cannot be on the same day.
- There are `h` halls, so at most `h` papers run on one day, all starting together.
- **The rent of a day is the length of its longest paper.** Any number of days may be used.

**Print the smallest total rent.**

Write the function `leastRent(length, clash, h)` (in Python and C: `least_rent`). Bit `j` of `clash[i]` is on if papers `i` and `j` clash.
