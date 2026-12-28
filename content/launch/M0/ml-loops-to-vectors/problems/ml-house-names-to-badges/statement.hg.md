Sports day par school mein `k` houses hain, jinke number `0` se `k - 1` tak hain. Har bachcha ek house mein hai. Jis naye bachche ka abhi koi house nahi, uske liye `-1` likha hai.

Computer model ko house number maatra ki tarah nahi padhna chahiye: house 3, house 1 ka "teen guna" nahi hai. Isliye har bachche ko **`k` jagah wali row** dete hain, har house ki ek jagah. Bachche ke apne house ki jagah 1 hota hai, aur baaki sab jagah 0.

`k = 4` ho to house `2` banta hai `0 0 1 0`. Aisi row ko **one-hot** kehte hain: sirf ek jagah "on" hai. House `-1` wale bachche ki row mein sirf zero hote hain.

$$B_{ij} = 1 \text{ if } h_i = j, \text{ otherwise } B_{ij} = 0$$

Yahan $h_i$ bachche $i$ ka house hai, aur $B_{ij}$ table ki row $i$ aur column $j$ ka number hai.

**Naya idea: arrays se indexing.** `T[r, c]` mein whole numbers ke do arrays de sakte ho. Tab iska matlab hai cells `(r[0], c[0])`, `(r[1], c[1])` aur aage, sab ek saath. Isliye `T[np.array([0, 1]), np.array([5, 3])] = 9` sirf do cells mein 9 likhta hai: row 0, column 5 aur row 1, column 3.

**`badge_table(houses, k)` likho.** `houses` `n` whole numbers ka array hai aur `k` houses ki ginti. 0 aur 1 ki table return karo, jiska shape `(n, k)` hai. Kisi house mein ek bhi bachcha na ho, ye ho sakta hai; uska column table mein rehta hai.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
