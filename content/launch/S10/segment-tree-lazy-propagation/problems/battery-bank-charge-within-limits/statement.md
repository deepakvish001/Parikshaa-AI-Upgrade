Under range changes that stay within `0` and `C`, report the lowest and highest charge in a range.

`n` batteries stand in a row. Each holds from `0` to `C` units, and battery `i` starts with `charge[i]`. There are `q` lines:

- `1 l r x`: every battery from `l` to `r` gets `x` units. If `x` is negative, `-x` units are drawn. A battery never goes above `C` or below `0`: extra units are lost, and an empty battery gives nothing more.
- `2 l r`: report the **lowest** and the **highest** charge among batteries `l` to `r`.

**Answer every line of type 2.**

Write the function `bankLevels(n, C, charge, ops)` (in Python and C: `bank_levels`) that returns a pair (lowest, highest) for each check.
