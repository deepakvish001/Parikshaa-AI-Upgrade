The mandi runs a contest between trading teams. A team's score is its number of **confirmed** deals, and its **penalty** is a number of minutes added up over those deals. Team X ranks above team Y if X has more deals, or the same number with a smaller penalty. Your rank is 1 plus the number of rivals above you.

In the last hour the board is frozen. Your score is final: `s` deals and penalty `p`. Rival `i` showed `solved[i]` deals and penalty `pen[i]`, and also has some **pending** deals. If a pending deal is confirmed, the rival gets 1 more deal, and the number written on that deal is added to its penalty. If it is rejected, nothing changes.

The auctioneer announces that **at most `k` of all pending deals** are confirmed.

**Find the worst rank your team can still end up with.**

Write the function `worstRank(s, p, k, solved, pen, pending)` (in Python and C: `worst_rank`) that returns this rank. `pending[i]` lists the numbers on rival `i`'s pending deals. In C the lists come as one array `add`, with `start[i]` to `start[i+1]` for rival `i`.
