A cave has `n` chambers. For `i = 2, ..., n`, one passage joins chamber `i` to chamber `p_i`, so the chambers form a tree. Seeing chamber `i` for the first time is worth `a_i` points.

A crew starts in some chamber with `R` ropes. First it makes a **plan**: a connected set of chambers that contains the start. Then it visits the whole plan in this way:

- In a chamber, it takes the passages that lead on to planned chambers one after the other, in any order it likes. The passage it came in by is not one of them.
- It finishes everything beyond one passage and comes back before it takes the next one. After the last one it need not come back, unless an earlier junction still waits for it.
- When it goes into a passage while another planned passage of this chamber still waits, it must leave **one rope** tied in the chamber. It takes that rope again when it comes back. When it goes into the last one, nothing waits, so no rope stays there.

The crew must always have the rope that it has to leave.

**For every chamber as the start, find the largest total worth of a plan that the crew can visit with `R` ropes.**

Write the function `bestPlans(n, R, up, worth)` (in Python and C: `best_plans`) that returns the `n` answers.
