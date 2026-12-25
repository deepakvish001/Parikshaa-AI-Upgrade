`n` relay banks hain, `1` se `n` tak number, aur `m` one-way links. Link `i` paisa bank `from[i]` se bank `to[i]` tak bhejta hai, aur ek transfer me zyada se zyada `limit[i]` rupaye le ja sakta hai.

Tumhe bank `1` se bank `n` ko ek transfer bhejna hai. Wo toota nahi ja sakta, isliye **route ka har link poora amount le jaaye**. Route me **zyada se zyada `k` links** ho sakte hain. Tumhare paas ek **boost voucher** bhi hai: tum **apne route ke ek link** ki limit `b` rupaye badha sakte ho, ya use hi mat karo.

**Sabse bada amount batao jo bhej sakte ho, aur us amount ko bhejne wale route ke sabse kam links.** Agar `k` links tak ka koi route bank `1` se bank `n` tak nahi hai, to jawab `-1` hai.

Function `largestTransfer(n, k, b, from, to, limit)` likho (Python aur C me: `largest_transfer`) jo amount aur links ki ginti lautaye.
