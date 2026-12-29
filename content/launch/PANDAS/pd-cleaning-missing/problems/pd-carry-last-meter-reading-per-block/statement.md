**Write `fill_readings(df)`. `df` has the columns `block` (text) and `reading` (number). Return the filled readings as a list or Series, one per line of the log, in the order of the log.**

The log is oldest line first, and lines of different blocks are mixed. A missing reading (`NaN`) is taken to be **the last reading written earlier for the same block**. If that block has no earlier reading, it stays missing.

The given program prints a missing value as `NaN`.
