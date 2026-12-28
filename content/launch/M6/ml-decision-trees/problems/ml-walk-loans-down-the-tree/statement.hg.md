Ek loan desk logon ko haan/na sawaalon ke chart se chhaantta hai. Insaan sabse upar se shuru karta hai, har step par ek sawaal ka jawab deta hai, aur ek aakhri risk number wale box par ruk jaata hai. Hazaaron log intezaar mein hain, aur desk ko saare jawab ek saath chahiye.

Chart ek tree hai jo paanch arrays mein rakha hai. Node 0 sabse upar hai. Jo node `i` sawaal poochta hai:

- `feature[i]` wo column hai jise dekhna hai aur `threshold[i]` limit hai;
- row `left[i]` par jaati hai jab `x[feature[i]] <= threshold[i]`, aur `right[i]` par jab wo bada ho.

Jo node kuch nahi poochta wo leaf hai: `left[i]` aur `right[i]` dono `-1` hain (uska `feature` `-1` aur `threshold` 0 hai) aur uska jawab `value[i]` hai. Sawaal poochne wale node ka `value` 0 hai aur wo kabhi jawab nahi hota. Nodes kisi bhi kram mein ho sakte hain: child ka number parent se chhota ho sakta hai.

**`walk_down(X, feature, threshold, left, right, value)` likho.** `X` ka shape `(n, d)` hai, har insaan ki ek row. Length `n` ke do arrays return karo: har row jis jawab tak pahunchti hai, aur usse kitne sawaal pooche gaye. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
