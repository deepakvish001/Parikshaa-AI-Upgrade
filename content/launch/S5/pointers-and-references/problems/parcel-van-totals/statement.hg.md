Kanpur goods yard me parcel vans jod kar trains banti hain. `n` vans hain, `1` se `n` tak numbered. Van `i` me `w[i]` gram parcels hain. Uske coupling me us van ka number hai jo uske peeche judi hai, `nxt[i]`, ya `0` agar peeche kuch nahi juda.

Yard master, Mr. Tiwari, ke paas `k` trains taiyaar hain. Har train ki sirf **pehli van** tumhe pata hai. Baaki train couplings ke peeche chal kar `0` tak milti hai.

**Har train ke liye print karo ki usme kitni vans hain aur uske parcels ka kul wazan kitna hai.**

Vans arrays me rakhe nodes hain: `w[i]` node `i` ki value hai, aur `nxt[i]` uska arrow, jahan `0` matlab null. Tum arrays par chal sakte ho, ya pointers (C++) ya references (Java) wale asli nodes bana sakte ho.

Function `trainTotals(head, w, nxt)` likho (Python aur C me: `train_totals`). Ye van `head` se shuru hone wali train ki vans ki ginti aur kul wazan lautata hai.

Kuch baatein dhyan me rakho:

- Koi van do trains me nahi hai, aur koi train loop nahi karti. Jo spare vans kisi train me nahi, wo bhi kisi train me point kar sakti hain; unse fark nahi padta.
- Train ek akeli van bhi ho sakti hai.
- Ek van me `10^9` gram tak hota hai, aur ek train me 30000 tak vans ho sakti hain. Total `2^31 - 1` se bahut upar ja sakta hai: 64-bit number lo (C++ aur C me `long long`, Java me `long`).
- **Vans** gino, unke beech ki couplings nahi. 3 vans wali train me 2 couplings hain aur jawab 3 hai.
