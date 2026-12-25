Coorg ki pahadiyon me `n` honey farms hain, aur `n - 1` roads unhe ek tree me jodte hain. Farm `i` aur farm `parent[i]` ke beech wale road ka toll `toll[i]` rupaye hai.

Sarkar theek `k` honey machines deti hai. Ek machine do alag farms share karte hain, aur ek farm zyada se zyada ek machine me hissa le sakta hai. Do farms tabhi share kar sakte hain jab wo paas hon: unke beech ke raaste me ek ya do roads hon. Agar farm `a` aur farm `b` machine share karte hain, to farm `a` ko `gain[a]` milta hai, farm `b` ko `gain[b]`, aur unke beech ke har road ka toll is pair ke liye ek baar lagta hai. Alag pairs ek hi road use kar sakte hain; tab har pair uska toll deta hai.

**Theek `k` pairs chuno taaki saare gains minus saare tolls jitna ho sake utna bada ho.** Result negative ho sakta hai. Di gayi limits me `k` pairs hamesha mil jaate hain.

Function `bestPairs(n, k, gain, parent, toll)` likho (Python aur C me: `best_pairs`) jo ye value lautaye.
