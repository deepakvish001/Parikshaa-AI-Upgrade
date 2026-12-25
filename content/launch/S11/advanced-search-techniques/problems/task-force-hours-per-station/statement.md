A district is forming a task force. There are `n` constables. Constable `i` works at station `s_i`, has closed `a_i` cases and worked `b_i` hours.

The task force has **exactly `k`** constables, and **at most `c` of them may come from the same station**. The rate of a task force is (total cases of its members) divided by (total hours of its members).

**Find the highest possible rate and print it as a fraction in lowest terms.** At least one valid task force always exists.

Write the function `bestRate(k, c, s, a, b)` (in Python and C: `best_rate`) that returns the numerator and the denominator.
