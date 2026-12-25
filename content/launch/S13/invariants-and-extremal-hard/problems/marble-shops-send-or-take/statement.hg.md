Ek sheher me khilaune ki `n` dukaanein hain. Dukaan `1` sabse purani hai, aur baaki har dukaan `i` ko ek purani dukaan `p_i` ne khola tha. Do dukaanein **neighbours** hain jab unme se ek ne doosri ko khola ho.

Dukaan `i` ke paas abhi `have_i` kanche hain aur use theek `want_i` kanche chahiye. Ek move me tum ek dukaan `v` chunte ho aur inme se ek kaam karte ho:

- dukaan `v` apne har neighbour ko 1 kancha **bhejti** hai, ya
- dukaan `v` apne har neighbour se 1 kancha **leti** hai.

Beech me dukaan par kanche udhaar ho sakte hain, yaani uski ginti kuch der zero se neeche ja sakti hai. Dukaan `v` ke har move ka kharcha `cost_v` rupaye hai, bhejne ka bhi aur lene ka bhi.

**Sabse kam total kharcha batao jiske baad har dukaan ke paas theek utne kanche hon jitne use chahiye.** Agar aisa kabhi nahi ho sakta, to jawab `-1` hai.

Function `cheapestMoves(n, p, have, want, cost)` likho (Python aur C me: `cheapest_moves`) jo jawab lautaye.
