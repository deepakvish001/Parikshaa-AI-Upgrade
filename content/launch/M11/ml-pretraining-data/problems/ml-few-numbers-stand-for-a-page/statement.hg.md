Ek hi khabar kai papers mein chhote badlaav ke saath chhapi. Har page ko har doosre page se word by word milana bahut dheema hai, isliye pehle har page ko ek chhota **signature** milta hai.

Page piece numbers $x$ ka ek **set** hai (jo number do baar aaye wo ek baar gina jaata hai). $P = 2147483647$ ke saath, hash function $h$ ke do diye gaye numbers $a_h$ aur $b_h$ hain:

$$g_h(x) = (a_h \cdot x + b_h) \bmod P$$

Page $S$ ke signature mein $H = \text{bands} \cdot \text{rows}$ numbers hain, har function ka ek:

$$\text{sig}_h(S) = \min_{x \in S} g_h(x)$$

Signature ko `bands` bands mein kaato, har band mein `rows` padosi numbers: functions `0 .. rows-1` band 0 hain, agle `rows` band 1, aur aise hi aage. Do pages **candidates** hain jab kam se kam ek band mein unke **saare** numbers barabar hon, har ek apni jagah par.

Candidates ke har pair ke liye do shares do:

- **estimate**: `H` jagahon mein se kitni par dono signatures barabar hain, `H` se bhaag dekar;
- dono sets ki **asli** samaanta, $J(S, T) = \frac{|S \cap T|}{|S \cup T|}$.

**`find_twins(pages, a, b, bands, rows)` likho.** `pages` 1-D `int64` arrays ki list hai; `a` aur `b` lambai `H` ke `int64` arrays hain. Teen cheezein return karo: shape `(K, 2)` ka integer array jisme candidate pairs `i < j` hon, pages 0 se gine hue, pehle `i` phir `j` se sorted; `K` estimates; `K` asli values. `K` 0 bhi ho sakta hai. Inputs ko mat badalna.
