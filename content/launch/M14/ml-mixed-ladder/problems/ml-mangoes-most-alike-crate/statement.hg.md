Ek phal wale ne kuch aam haath se crates mein chhaante hain. Har aam ki measurements ki ek row hai: weight grams mein, length centimetres mein, mithaas waghera. Naye aam aate hain, aur har ek ko us crate mein jaana chahiye jiske aam uske jaise sabse zyada hain. Par ek gram aur ek centimetre barabar kadam nahi hain, isliye pehle columns ko barabari par laana hai.

**`pick_crates(known, crate, new)` likho.** `known` ka shape `(n, d)` hai, `crate` mein `0` se `k - 1` tak ke `n` poore numbers hain (har crate mein kam se kam ek aam hai) aur `new` ka shape `(m, d)` hai.

1. Har column ke liye sirf **known** aamon ka mean $\mu$ aur spread $\sigma$ lo, jahan $\sigma^2$ un saare `n` par $(x - \mu)^2$ ka average hai (`n` se divide).
2. Har value $x$ ko, known ho ya new, $(x - \mu) / \sigma$ mein badlo. Jis column mein saare known aamon ki value **ek hi** hai, wo poora chhod diya jaata hai, new aamon mein wahan kuch bhi ho.
3. Crate ka centre uske known aamon ki badli hui rows ka mean hai.
4. Naya aam us crate mein jaata hai jiska centre sabse paas hai, aam distance $\sqrt{\sum_j (z_j - c_j)^2}$ se, jahan $z$ uski badli hui row hai aur $c$ centre.

Length `m` ke do arrays return karo: crate aur uske centre tak ki distance. Jin distances mein `0.000000001` se kam farq ho wo barabar maani jaati hain; tab sabse chhota crate number jeetta hai. Agar har column chhoot jaye, to saari distances 0 hain.

Inputs ko mat badalna. Function ke aas paas ka program cases padhta hai aur result print karta hai.
