A valley has `n` hill villages and `m` **one-way** message relays. A relay `u v` means: as soon as village `u` gets a flood warning, village `v` gets it too. It does not work from `v` to `u`.

Some villages already have a radio, so they get the warning straight from the district office. You may also give a satellite phone to any village `i`, for `cost[i]` rupees. A village with a phone gets the warning from the office as well.

**Every village must get the warning. Find the smallest total cost of the new phones, and how many phones that plan uses.**

Write the function `warningPlan(n, cost, radio, edges)` (in Python and C: `warning_plan`) that returns the number of phones and the total cost.
