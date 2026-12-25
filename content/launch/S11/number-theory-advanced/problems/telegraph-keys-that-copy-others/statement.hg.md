Ek telegraph training room me ek screen code dikhati hai, aur room ke liye ek prime number `p` tay hai. `n` keys hain. Key `i` par number `keys[i]` likha hai.

Kisi ek key se practice ke liye screen ko `1` par reset karte hain. Key ko har baar dabane par code us key ke number se multiply hota hai, aur screen sirf `p` se bhaag dene ke baad ka remainder rakhti hai.

Key `i`, key `j` ki **nakal kar sakti hai** agar key `i` ko kuch baar (zero ya zyada) dabakar screen par `keys[j]` aa sakta hai.

**Aise ordered pairs `(i, j)` gino jinme `i ≠ j` ho aur key `i`, key `j` ki nakal kar sake.** Same number wali do keys phir bhi alag keys hain.

Function `countCopies(p, keys)` likho (Python aur C me: `count_copies`) jo ye ginti lautaye.
