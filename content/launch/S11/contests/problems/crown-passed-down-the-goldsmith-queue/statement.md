The goldsmiths' guild is making a crown. `n` goldsmiths stand in a queue. Goldsmith `i` has a **skill** `s`, and can add `v` grams of gold work to the crown.

The crown is given to any one goldsmith first. After working on it, he may hand it to **some goldsmith later in the queue**, not only the next one, or stop there. So the crown visits goldsmiths `i1 < i2 < ... < ik`, with `k ≥ 1`. We call this a **route**.

A hand-over from goldsmith `i` to a later goldsmith `j` is allowed only if all of these hold:

- the skill does not go down: `s_j ≥ s_i`;
- the giver trusts only a small step up: `s_j - s_i ≤ r_i`;
- the receiver takes work only from someone close enough: `s_j - s_i ≤ d_j`.

**Find the largest total gold work of a route, and the number of routes with this total, modulo `1000000007`.** Two routes are different if the sets of goldsmiths are different. A route that reaches the largest total is a **best route**.

The guild also wants to know whom it cannot do without. **Count the goldsmiths who are part of every best route.**

Write the function `bestCrown(n, smith)` (in Python and C: `best_crown`), where each goldsmith is given as `s, r, d, v`, that returns the three numbers.
