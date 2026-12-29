**Har gate ke khulne ka integer minute aise chuno ki saari limits maani jaayein aur shikayatein sabse kam hon.** `n` canal gates ek tree hain: gate `1` nadi par, aur gate `i` ko `parent[i]` se paani.

Gate `i` ko gate `parent[i]` ke kam se kam `low[i]` aur zyada se zyada `high[i]` minute baad khulna hai.

Uska kisaan minute `wish[i]` chahta hai. Wish se har minute pehle ya baad ek shikayat.

Minute suryoday se gine jaate hain aur negative bhi ho sakte hain.

`leastShift(n, wish, parent, low, high)` likho (Python aur C me: `least_shift`) jo ye ginti lautaye.
