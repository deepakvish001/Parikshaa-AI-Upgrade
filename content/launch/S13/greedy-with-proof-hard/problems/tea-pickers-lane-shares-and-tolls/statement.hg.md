Munnar ke paas ek chai ka bagaan `n` jagahon ka tree hai. Jagah `1` gate hai, aur har doosri jagah `v` tak ek lane jagah `p_v` se aati hai. Jis jagah se aage koi lane nahi jaati, wo **dead end** hai.

Ek subah har picker gate se shuru karta hai aur lanes par neeche dead end tak chalta hai. Har picker apna raasta khud chunta hai, aur kai pickers ek hi lane le sakte hain. Jagah `v` tak ki lane ke liye:

- Lane par pehla picker `c_1` rupaye ki pattiyan todta hai, doosra `c_2` ki, aur aise hi `c_t` tak. Baad wale pickers ko wahan kuch nahi milta. Ye numbers kabhi badhte nahi: `c_1 ≥ c_2 ≥ ... ≥ c_t`.
- Lane par chalne wala **har** picker `z_v` rupaye ka toll deta hai.

**Har `k = 1, 2, ..., m` ke liye sabse badi kul kamaai (pattiyan minus toll) batao, jab theek `k` pickers chalte hain.** Jawab ek doosre par nirbhar nahi. Jawab negative ho sakta hai, kyunki saare `k` pickers ko chalna hi hai.

Function `bestHarvest(n, m, parent, toll, shares)` likho (Python aur C me: `best_harvest`) jo `m` numbers lautaye.
