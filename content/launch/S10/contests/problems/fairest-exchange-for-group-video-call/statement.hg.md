Ek video-call company ke `n` exchanges cables se ek tree me jude hain. Exchange `1` main hai. Baaki har exchange `i` se ek cable parent exchange `p_i` tak jaati hai, jiska number chhota hai. Signal ko ye cable paar karne me `w_i` microseconds lagte hain, dono directions me.

Ek group call me `k` users hain. Unke exchanges `a_1, ..., a_k` hain, sab alag. Company ko **call host karne ke liye ek exchange** chunna hai. Wo `n` me se koi bhi ho sakta hai, sirf users wale exchanges nahi. Host ka **delay** host se call ke kisi bhi user tak ka sabse bada signal time hai.

**Har call ke liye sabse chhote delay wala host aur wo delay batao.** Agar kai exchanges ka delay sabse chhota ho, to sabse chhote number wala lo.

Function `relaySpots(parent, weight, calls)` likho (Python aur C me: `relay_spots`) jo har call ke liye host aur delay lautaye.
