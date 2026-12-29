Ek prime number `p` tay hai, aur `n` keys hain; key `i` par number `keys[i]` likha hai. **Aise ordered pairs `(i, j)` gino jinme `i ≠ j` ho aur key `i`, key `j` ki nakal kar sake.**

- Kisi key ko use karne se pehle screen `1` par reset hoti hai. Har baar dabane par code us key ke number se multiply hota hai, aur sirf `p` se bhaag dene ke baad ka remainder rakha jaata hai.
- Key `i`, key `j` ki **nakal kar sakti hai** agar key `i` ko kuch baar (zero ya zyada) dabakar screen par `keys[j]` aa sakta hai.
- Same number wali do keys phir bhi alag keys hain.

Function `countCopies(p, keys)` likho (Python aur C me: `count_copies`) jo ye ginti lautaye.
