Ek seedhi canal road par `n` khet aur `m` godown hain. Khet `i` kilometre `x[i]` par hai aur uske paas `w[i]` quintal anaaj hai. Godown `j` kilometre `g[j]` par hai aur usme `c[j]` quintal ki jagah hai. Dono lists left se right di gayi hain.

Ek khet ka poora anaaj ek hi godown me jaata hai. Kram banaye rakhna hai: har godown kheton ka ek lagataar hissa leta hai (khaali bhi ho sakta hai), pehla godown pehla hissa, doosra agla hissa, aur aise hi, jab tak har khet na le liya jaaye.

Ek quintal ko ek kilometre le jaane ka kharcha `1` rupaya hai. Godown ko jagah se zyada bhara ja sakta hai, lekin agar usme `c[j]` se `e` quintal zyada aaye, to `e * e` rupaye ka fine lagta hai.

**Carting aur fine ka sabse kam total batao.**

Function `leastCost(n, m, x, w, g, c)` likho (Python aur C me: `least_cost`) jo ye total lautaye.
