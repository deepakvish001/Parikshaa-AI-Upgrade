Each hostel block has its own water meter. One boy walks around and writes a common log, oldest line first: the `block` and the `reading` of its meter. Lines of different blocks are mixed. Sometimes he writes the block but forgets the reading (`NaN`).

A forgotten reading is taken to be **the last reading written earlier for the same block**. If that block has no earlier reading, it stays missing.

**Write `fill_readings(df)`. `df` has the columns `block` (text) and `reading` (number). Return the filled readings as a list or Series, one per line of the log, in the order of the log.**

The given program prints a missing value as `NaN`.
