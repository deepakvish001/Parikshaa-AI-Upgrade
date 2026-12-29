Transformer ki **feed-forward layer** nikaalo, jo har word ko akele same weights se chalati hai, aur wo middle units gino jo kabhi nahi jalte.

Word `d` numbers ki list $x$ hai. Layer teen kaam karti hai:

$$m = \max(0,\ x W_1 + b_1) \qquad y = m W_2 + b_2$$

1. **Widen:** $x W_1 + b_1$ `h` numbers ki list hai, aam taur par `d` se zyada.
2. **Bend:** 0 se neeche ka har number 0 ban jaata hai. Result middle list $m$ hai.
3. **Narrow:** $m W_2 + b_2$ phir `d` numbers ki list hai. Ise bend nahi karte.

`h` middle jagahon me se koi **asleep** hai jab $m$ me uska number batch ke **har text ke har word** ke liye 0 ho.

**`desk_work(x, W1, b1, W2, b2)` likho.** Saare arguments float64 arrays hain: `x` ki shape `(B, T, d)`, yaani `T` words ke `B` texts; `W1` `(d, h)`, `b1` `(h,)`, `W2` `(h, d)` aur `b2` `(d,)`. Word ek row hai, isliye matrix ke baayein khada hota hai. **Return karo** saare $y$ ka array, shape `(B, T, d)`, aur asleep jagahon ki ginti. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
