The reading hall of a university library writes down one number for each of `n` time slots: `change[i]` is the students who came in minus the students who left during slot `i`.

A librarian's shift starts at slot `l`. She begins her own counter at `0` and adds `change[l]`, then `change[l + 1]`, and so on. The counter may become negative, because some students who leave had come before her shift. She must call for extra staff at the first slot where her counter is `c` or more.

Events happen one by one:

- `1 i v`: the register is corrected, `change[i]` becomes `v`.
- `2 l c`: a shift starts at slot `l`. **Find the first slot `r ≥ l` with `change[l] + … + change[r] ≥ c`, or `-1` if there is none.**

Write the function `firstFullSlot(n, change, events)` (in Python and C: `first_full_slot`) that returns the answers of the events of type `2` in order.
