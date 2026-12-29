**Farms ke theek `k` pairs aise chuno ki saare gains minus saare tolls sabse bada ho.** `n` farms `n - 1` roads se ek tree banate hain; farm `i` aur `parent[i]` ke beech road ka toll `toll[i]`.

Pair ek machine share karta hai. Farm zyada se zyada ek pair me. Pair tabhi jab raaste me ek ya do roads hon.

Pair `a`, `b` ko `gain[a]` aur `gain[b]` milta hai, aur beech ke har road ka toll ek baar lagta hai. Pairs same road le sakte hain, har ek toll deta hai.

Result negative ho sakta hai; `k` pairs hamesha milte hain.

`bestPairs(n, k, gain, parent, toll)` likho (Python aur C me: `best_pairs`) jo ye value lautaye.
