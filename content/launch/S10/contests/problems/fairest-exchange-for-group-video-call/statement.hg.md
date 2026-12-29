Har group call ke liye wo exchange chuno jahan se sabse door wala user jitna ho sake paas ho.

- `n` exchanges tree me jude hain. Exchange `1` main hai. Baaki har exchange `i` se ek cable chhote number wale parent `p_i` tak jaati hai, aur signal ko use paar karne me `w_i` microseconds lagte hain, dono directions me.
- Call me `k` users hain jinke exchanges `a_1, ..., a_k` sab alag hain.
- Host `n` me se **koi bhi** exchange ho sakta hai. Uska **delay** host se kisi bhi user tak ka sabse bada signal time hai.

**Har call ke liye sabse chhote delay wala host aur wo delay lautao.** Agar kai hon to sabse chhota number lo.

Function `relaySpots(parent, weight, calls)` likho (Python aur C me: `relay_spots`).
