Ek food delivery app ke `k` areas hain. Ek checker roz ek area mein jaata hai aur uska number $f_i$ likhta hai, jaise wahan ki aam deri. In notes ka average poore sheher ka average batana chahiye.

`m` travel plans hain. Plan $p$ poore numbers ki ek table $F$ hai. Area $i$ mein ek din ke baad agla din area $j$ mein (jo phir se $i$ bhi ho sakta hai) is probability se bitta hai:

$$P_{ij} = \frac{F_{ij}}{w_i}, \qquad w_i = \sum_j F_{ij}$$

Agla area sirf aaj ke area par depend karta hai. Har table mein har column ka sum usi number wali row ke sum ke barabar hai, aur ek case ke saare plans ke row sums $w_i$ ek jaise hain. Isliye har plan mein checker area $i$ mein dino ka $\pi_i = w_i / \sum_j w_j$ hissa bitata hai. Har plan mein har area se har doosre area tak pahuncha ja sakta hai. Pehla area $\pi_i$ probabilities se chuna jaata hai.

Maano $M_n$ pehle $n$ dino ke notes ka average hai. Saare plans sahi mean dete hain, par ek jitni tezi se nahi: ek ke baad ek aane wale din independent nahi hote. $n$ badhne par $n \cdot \text{Var}(M_n)$ har plan ke liye ek number $v$ par tik jaata hai. Wo 0 bhi ho sakta hai.

Agar har din ka area $\pi$ se naya chuna jaata, to wo number seedha variance $s^2 = \sum_i \pi_i (f_i - \bar f)^2$ hota, jahan $\bar f = \sum_i \pi_i f_i$ hai. Isliye $c = v / s^2$ batata hai ki **plan ke kitne din ek nayi nazar ke barabar hain**.

**`worth_of_days(F, f)` likho.** `F` ka shape `(m, k, k)` hai aur usme poore numbers hain, `f` ka shape `(k,)` hai. `m` values $v$ ka array, `m` values $c$ ka array, aur sabse achhe plan ka index (0 se) return karo: **pehla** plan jiska $c$ sabse chhote $c$ se zyada se zyada `0.000001` upar hai. Exact limits do, kisi bade $n$ ki values nahi.
