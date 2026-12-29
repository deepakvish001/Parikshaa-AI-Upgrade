House numbers ke array ko one-hot table me badlo.

`k` houses hain, `0` se `k - 1` tak. Jis bachche ka abhi house nahi, use `-1` likha hai. Model house 3, maan lo, ko house 1 ka "teen guna" na samjhe, isliye har bachche ko **`k` jagahon ki row** milti hai: uske house par 1, baaki sab par 0. Aisi row **one-hot** kehlati hai.

`k = 4` me house `2` `0 0 1 0` banta hai. House `-1` wale bachche ki row me sirf zeros hain.

$$B_{ij} = 1 \text{ if } h_i = j, \text{ otherwise } B_{ij} = 0$$

Yahan $h_i$ bachche $i$ ka house hai, aur $B_{ij}$ row $i$, column $j$ ka number.

**Naya idea: arrays se indexing.** `T[r, c]` do poore numbers ke arrays le sakta hai, matlab cells `(r[0], c[0])`, `(r[1], c[1])` waghera ek saath. To `T[np.array([0, 1]), np.array([5, 3])] = 9` sirf do cells me 9 likhta hai: row 0, column 5 aur row 1, column 3.

**`badge_table(houses, k)` likho.** `houses` `n` poore numbers ka array hai aur `k` houses ki ginti.

**0 aur 1 ki table return karo, shape `(n, k)`.** Jis house me koi bachcha nahi, uska column bhi rehta hai. Aas paas ka program cases padhta hai aur results print karta hai.
