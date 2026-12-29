Tree ke har node ke liye wahan se shuru hone wale path ka best score nikaalo.

`n` camps `n − 1` raaston se jude hain, isliye kisi bhi do camps ke beech theek ek route hai. Camp `i` par `v[i]` supply points hain. `a` aur `b` ke beech ka raasta chalne me `w` energy lagti hai.

Ek sair kisi camp se shuru hoti hai, kisi doosre camp tak route par jaati hai (ya wahin rehti hai), aur **wapas nahi aati**. Uska score route ke saare camps ki supply, dono sire shaamil, minus chale raaston ki energy hai.

**Har camp ke liye wahan se shuru hone wali sair ka best score return karo.**

Function `bestOutings(v, edges)` likho (Python aur C me: `best_outings`) jo `n` numbers lautaye.
