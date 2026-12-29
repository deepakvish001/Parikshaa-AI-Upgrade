Choose which evenings get a show so that the total ticket money is largest and the projector never overheats.

For each of the next `n` evenings, `pay[i]` is the ticket money a show would bring. The projector starts at heat `0`.

- A **show** raises its heat by `1`.
- An evening **off** lowers its heat by `2`, but never below `0`.
- The heat must **never go above** `k`.

**Return the largest total ticket money.**

Write the function `maxEarning(pay, k)` (in Python and C: `max_earning`) that returns it.
