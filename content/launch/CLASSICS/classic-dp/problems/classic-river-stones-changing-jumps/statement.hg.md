**Batao ki aakhri patthar tak pahunch sakte ho ya nahi.** Seedhi line me `n` patthar hain; har position pehle patthar se steps me di gayi hai, to pehla patthar `0` par hai. Tum usi par khade ho.

Sirf aage aur sirf patthar par koodte ho. Pehla jump theek `1` step ka hona chahiye. `k` length ke jump ke baad agla jump `k - 1`, `k` ya `k + 1` steps ka hona chahiye. Jump kam se kam `1` step ka hota hai. Har patthar istemal karna zaroori nahi.

Function `canCross(stones)` likho (Python aur C me: `can_cross`) jo true ya false lautaye.
