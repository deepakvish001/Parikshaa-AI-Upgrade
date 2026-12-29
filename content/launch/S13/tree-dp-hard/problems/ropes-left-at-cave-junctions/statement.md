For every chamber as the start, find the largest total worth of a plan that a crew can visit with `R` ropes.

- There are `n` chambers. For `i = 2, ..., n`, one passage joins chamber `i` to chamber `p_i`, so they form a tree.
- Seeing chamber `i` for the first time is worth `a_i` points.
- A **plan** is a connected set of chambers that contains the start.

The crew visits the whole plan like this:

- In a chamber, it takes the passages that lead on to planned chambers one after another, in any order. The passage it came in by is not one of them.
- It finishes everything beyond one passage and comes back before it takes the next. After the last one it need not come back, unless an earlier junction still waits for it.
- When it goes into a passage while another planned passage of this chamber still waits, it must leave **one rope** tied in the chamber. It takes the rope back when it returns. Going into the last passage, no rope stays.

The crew must always have the rope that it has to leave.

**Return the largest worth for every start.**

Write `bestPlans(n, R, up, worth)` (in Python and C: `best_plans`) that returns the `n` answers.
