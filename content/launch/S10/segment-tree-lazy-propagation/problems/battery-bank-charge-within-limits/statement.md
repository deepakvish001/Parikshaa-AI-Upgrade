A solar village keeps `n` batteries in a row. Every battery can hold from `0` to `C` units, and battery `i` starts with `charge[i]` units. The day's log has `q` lines:

- `1 l r x`: every battery from `l` to `r` gets `x` units. If `x` is negative, `-x` units are drawn instead. A battery never goes above `C` or below `0`: the extra units are lost, and an empty battery gives nothing more.
- `2 l r`: the technician checks batteries `l` to `r`. Report the **lowest** and the **highest** charge among them.

**Answer every line of type 2.**

Write the function `bankLevels(n, C, charge, ops)` (in Python and C: `bank_levels`) that returns a pair (lowest, highest) for each check.
