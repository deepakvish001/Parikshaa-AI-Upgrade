**Har `k = 1, 2, ..., m` ke liye sabse badi kul kamai (pattiyan minus toll) batao, jab theek `k` pickers chalte hain.**

Chai bagaan `n` jagahon ka tree hai. Jagah `1` gate hai, aur har doosri jagah `v` tak ek lane jagah `p_v` se aati hai. **Dead end** wo jagah hai jahan se aage lane nahi. Har picker gate se dead end tak neeche chalta hai, raasta khud chunkar. Kai pickers ek lane le sakte hain. `v` tak ki lane par:

- Pehla picker `c_1` rupaye ki pattiyan todta hai, doosra `c_2`, aur aise `c_t` tak. Baad walon ko kuch nahi. Values kabhi badhti nahi: `c_1 ≥ c_2 ≥ ... ≥ c_t`.
- Lane par chalne wala **har** picker `z_v` rupaye toll deta hai.

Jawab ek doosre par nirbhar nahi. Jawab negative ho sakta hai, kyunki saare `k` pickers ko chalna hai.

`bestHarvest(n, m, parent, toll, shares)` likho (Python aur C me: `best_harvest`) jo `m` numbers lautaye.
