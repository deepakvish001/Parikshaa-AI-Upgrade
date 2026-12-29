Do maps ke mean times ka observed gap aur uska permutation p-value lautao.

Kuch riders ko random draw se naya map mila, aur har ek ne ek delivery ki.

$$\text{gap} = \text{mean minutes with the new map} - \text{mean minutes with the old map}$$

`shuffles` me $B$ pehle se nikale random reassignments hain. Shuffle **utna hi extreme** hai jab uska gap 0 se asli gap jitna ya zyada door ho, kisi bhi taraf. Theek barabar doori gini jaati hai, rounding chhupaye tab bhi. $c$ aise shuffles hon to:

$$p = \frac{1 + c}{1 + B}$$

**`lucky_draw(minutes, new_map, shuffles)` likho.** `minutes` shape `(n,)` ka integer array, `new_map` 0/1 shape `(n,)` (1 naya map), `shuffles` `(B, n)`, har row ek draw jisme `new_map` jitne ones.

**Asli gap aur $p$ return karo.** Inputs ko mat badalna.
