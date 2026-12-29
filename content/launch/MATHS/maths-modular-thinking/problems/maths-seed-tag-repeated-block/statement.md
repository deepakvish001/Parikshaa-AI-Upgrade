A sack's tag number is the same block of digits `s` written exactly `r` times, one after another: the block `27` written 3 times gives `272727`. The block may start with zeros, and those zeros are written too.

There are `m` bins numbered `0` to `m - 1`, and a sack goes to the bin numbered by the **remainder of its tag number divided by `m`**. **Find the bin of the sack.**

Write the function `binNumber(block, r, m)` (in Python and C: `bin_number`) that returns the bin. The block is given as text.
