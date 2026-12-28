Network ki ek layer ek mod par khatam hoti hai: har score $z$ apne aap ReLU ya sigmoid se guzarta hai aur output $a$ deta hai.

- `relu`: $a = \max(0, z)$, theek $z = 0$ par slope 0 hai
- `sigmoid`: $a = \frac{1}{1 + e^{-z}}$

Training ko wapas ka raasta chahiye. Baaki network har output $a$ ke liye pehle hi bata chuka hai ki wo $a$ badhe to loss $L$ (network kitna galat hai, ye batane wala number) kitni tezi se badhta hai. Yahi **incoming gradient** $G = \frac{\partial L}{\partial A}$ hai. Ab yahi cheez scores ke liye chahiye: $\frac{\partial L}{\partial Z}$.

**`pass_back(name, Z, G)` likho.** `name` `"relu"` ya `"sigmoid"` hai. `Z` mein mod se **pehle** ke scores hain aur `G` mein incoming gradient. Dono float arrays ka shape `(n, m)` hai: har example ki ek row, har unit ka ek column. `(n, m)` shape ka array return karo jisme har score ka gradient ho. Score ka size 1000 tak ho sakta hai, aur wahan bhi jawab ek seedha number hona chahiye. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
