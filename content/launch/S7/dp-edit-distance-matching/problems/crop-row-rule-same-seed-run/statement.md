Say whether the plan `p` can cover the whole row `s`, in order.

- Each small letter in `s` is one plant of some crop.
- In `p`, a small letter means exactly one plant of that crop.
- `?` means exactly one plant of any crop.
- `*` means a run of **zero or more plants that are all the same crop**. Different stars may use different crops.

**Print `YES` or `NO`.**

Write the function `followsPlan(p, s)` (in Python and C: `follows_plan`) that returns true or false.
