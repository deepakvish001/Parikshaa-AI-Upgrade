The village has one loudspeaker, and `n` candidates want to use it on election eve. Candidate `i` needs it for `d_i` minutes without a break, and offered two starting minutes, `p_i` and `q_i`. Exactly one of them must be chosen.

A candidate who starts at minute `s` holds the loudspeaker for the time `[s, s + d_i)`. So one announcement may start at the very minute another ends. **No two announcements may overlap.**

**Decide whether such a plan exists. If it does, choose a start for every candidate.** Print any correct plan.

Write the function `planAnnouncements(p, q, d)` (in Python and C: `plan_announcements`). It returns a string with `1` (take `p_i`) or `2` (take `q_i`) for every candidate, or says that there is no plan.
