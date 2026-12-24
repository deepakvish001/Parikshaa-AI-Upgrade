A farmer planted one row, written as a string `s`: each small letter is one plant of some crop. His plan is a string `p`:

- a small letter means exactly one plant of that crop;
- `?` means exactly one plant of any crop;
- `*` means a run of **zero or more plants that are all the same crop**. Different stars may use different crops.

**Say whether the whole plan can cover the whole row, in order.** Print `YES` or `NO`.

Write the function `followsPlan(p, s)` (in Python and C: `follows_plan`) that returns true or false.
