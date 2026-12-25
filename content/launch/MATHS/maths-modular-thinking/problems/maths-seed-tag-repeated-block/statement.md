On a farm, a machine writes the tag number of a seed sack by stamping the same block of digits `s` exactly `r` times, one stamp right after the other. For example, the block `27` stamped 3 times gives the tag `272727`. The block may start with zeros, and those zeros are stamped too.

The godown has `m` bins numbered `0` to `m - 1`. A sack goes to the bin whose number is the **remainder of its tag number divided by `m`**.

**Find the bin of the sack.**

Write the function `binNumber(block, r, m)` (in Python and C: `bin_number`) that returns the bin. The block is given as text.
