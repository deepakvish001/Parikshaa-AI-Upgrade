**Decide whether a start time can be chosen for every candidate so that no two announcements overlap. If it can, print any correct plan.**

- There is one loudspeaker and `n` candidates.
- Candidate `i` needs it for `d_i` minutes without a break, and offers two starting minutes, `p_i` and `q_i`. Exactly one must be chosen.
- A candidate who starts at minute `s` holds the loudspeaker for `[s, s + d_i)`. So one announcement may start at the very minute another ends.

Write the function `planAnnouncements(p, q, d)` (in Python and C: `plan_announcements`). It returns a string with `1` (take `p_i`) or `2` (take `q_i`) for every candidate, or says that there is no plan.
