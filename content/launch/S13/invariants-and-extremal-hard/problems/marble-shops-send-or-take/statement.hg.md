**Moves ka sabse kam total kharcha batao jiske baad har dukaan ke paas theek utne marbles hon jitne use chahiye, ya `-1`.** `n` dukaanein ek tree me hain. Dukaan `1` root hai, aur baaki har dukaan `i` ka ek purana parent `p_i` hai. Parent aur child **neighbours** hain.

Dukaan `i` ke paas `have_i` marbles hain aur chahiye `want_i`. Ek move me ek dukaan `v` chuno:

- `v` har neighbour ko 1 marble **bhejti** hai, ya
- `v` har neighbour se 1 marble **leti** hai.

Beech me ginti zero se neeche ja sakti hai. Dukaan `v` ke har move ka kharcha `cost_v` rupaye hai, bhejne ka bhi aur lene ka bhi.

`cheapestMoves(n, p, have, want, cost)` likho (Python aur C me: `cheapest_moves`) jo jawab lautaye.
