Ek ring road par `n` bicycle dukaanein hain. Dukaan `i` ka balance `a[i]` hai, jo negative bhi ho sakta hai. Uske padosi dukaan `i-1` aur `i+1` hain, aur dukaan `n` aur `1` bhi padosi hain.

Association ka ek ajeeb niyam hai. **Jab tak kisi dukaan ka balance negative hai**, aisi ek dukaan chuni jati hai. Maano uska balance `-v` hai. Uska balance `+v` ho jata hai, aur uske **dono** padosiyon ke balance se `v` ghat jata hai. Ye ek move hai. To saare balances ka jod kabhi nahi badalta.

**Jab tak koi balance negative na rahe, kitne moves hote hain?** Ye dikhaya ja sakta hai ki ginti is par depend nahi karti ki har baar kaun si negative dukaan chuni gayi. Agar moves kabhi khatam hi nahi hote, to jawab `-1` hai.

Moves ki ginti bahut badi ho sakti hai. Use poora exact print karo.

Function `countMoves(n, a)` likho (Python aur C me: `count_moves`).
