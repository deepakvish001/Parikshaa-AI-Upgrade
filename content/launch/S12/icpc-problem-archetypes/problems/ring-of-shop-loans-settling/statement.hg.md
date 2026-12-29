**Jab tak koi balance negative na rahe, kitne moves hote hain? Agar moves kabhi khatam hi nahi hote, to jawab `-1` hai.** Ginti bahut badi ho sakti hai; use poora exact print karo.

- Ek ring par `n` dukaanein hain. Dukaan `i` ka balance `a[i]` hai, jo negative bhi ho sakta hai.
- Dukaan `i` ke padosi `i-1` aur `i+1` hain, aur dukaan `n` aur `1` bhi padosi hain.
- **Jab tak kisi dukaan ka balance negative hai**, aisi ek dukaan chuni jati hai. Maano uska balance `-v` hai. Uska balance `+v` ho jata hai, aur uske **dono** padosiyon ke balance se `v` ghat jata hai. Ye ek move hai.
- Ye dikhaya ja sakta hai ki moves ki ginti is par depend nahi karti ki har baar kaun si negative dukaan chuni gayi.

Function `countMoves(n, a)` likho (Python aur C me: `count_moves`).
