An array `change[i]` holds `n` numbers: the students who came in minus the students who left during slot `i`. Events happen one by one:

- `1 i v`: the register is corrected, `change[i]` becomes `v`.
- `2 l c`: a shift starts at slot `l`. **Find the first slot `r ≥ l` with `change[l] + … + change[r] ≥ c`, or `-1` if there is none.**

The counter of a shift starts at `0` at slot `l` and adds `change[l]`, then `change[l + 1]`, and so on. It may become negative.

Write the function `firstFullSlot(n, change, events)` (in Python and C: `first_full_slot`) that returns the answers of the events of type `2` in order.
