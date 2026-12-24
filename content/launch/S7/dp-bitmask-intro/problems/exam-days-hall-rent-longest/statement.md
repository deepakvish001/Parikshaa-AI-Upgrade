A college has `n` exam papers to hold. Paper `i` lasts `len[i]` minutes. There are `m` clashing pairs: two papers of a pair share students, so they cannot be on the same day. The college has `h` halls, so at most `h` papers can run on one day, all starting together.

The halls are rented until the last paper of the day ends. So **the rent of a day is the length of its longest paper**. The college may use as many days as it likes.

**Place every paper on some day, obeying both limits, so that the total rent of all days is as small as possible. Print that total.**

Write the function `leastRent(length, clash, h)` (in Python and C: `least_rent`). Bit `j` of `clash[i]` is on if papers `i` and `j` clash.
