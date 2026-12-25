Jaipur ke paas ek expressway me ek line me `n` parts hain. Part `i` ki speed limit `s_i` hai.

Road ek ke baad ek `k` sections se bani hai, har ek me `g` parts, to `n = k · g`. Shuru me ek section ke saare parts ki limit barabar hai. Aapke function ke bahar ka code poori list pehle se bana deta hai.

Jo driver part `l` par aata hai aur part `r` ke baad nikalta hai, use part `l` ki shuruaat me ek **board** dikhta hai. Uske baad naya board sirf wahan hota hai jahan limit badalti hai, yaani us part ki shuruaat me jiski limit theek pehle wale part se alag hai. To limits `60 60 80 60` ke liye 3 boards chahiye.

Road office `q` steps me kaam karta hai:

- `1 l r x`: baarish. `l` se `r` tak ke parts par `x` se upar ki har limit `x` ho jaati hai. Baaki waisi hi rehti hain.
- `2 l r v`: repair poora hua. `l` se `r` tak ke parts par har limit `v` badh jaati hai.
- `3 l r`: ek driver abhi ki limits ke saath part `l` se part `r` tak jaana chahta hai.

**Type 3 ke har step ke liye batao ki driver ko kitne boards dikhenge.**

Function `speedBoards(n, limit, steps)` likho (Python aur C me: `speed_boards`) jo jawab kram se lautaye.
