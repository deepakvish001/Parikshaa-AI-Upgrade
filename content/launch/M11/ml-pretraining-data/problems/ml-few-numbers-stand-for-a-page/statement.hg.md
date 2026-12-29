Near-duplicate pages jaldi dhoondo: har page ko ek chhoti **signature** (MinHash) do aur sirf un pages ko compare karo jo kisi band me milte hain (LSH).

Page piece numbers $x$ ka **set** hai (do baar aaya number ek baar ginta hai). $P = 2147483647$ ke saath hash function $h$ ke do diye numbers $a_h$ aur $b_h$ hain:

$$g_h(x) = (a_h \cdot x + b_h) \bmod P$$

Page $S$ ki signature me $H = \text{bands} \cdot \text{rows}$ numbers hain, har function ka ek:

$$\text{sig}_h(S) = \min_{x \in S} g_h(x)$$

Signature ko `rows` saath wale numbers ke `bands` bands me kaato: functions `0 .. rows-1` band 0 hain, agle `rows` band 1, aur aage aise hi. Do pages **candidates** hain jab kam se kam ek band me unke **saare** numbers apni apni jagah barabar hon.

Har candidate pair ke liye do shares do:

- **estimate**: `H` jagahon me se kitni par dono signatures barabar hain, bhaag `H`;
- dono sets ki **asli** likeness, $J(S, T) = \frac{|S \cap T|}{|S \cup T|}$.

**`find_twins(pages, a, b, bands, rows)` likho.** `pages` 1-D `int64` arrays ki list hai; `a` aur `b` `H` length ke `int64` arrays. **Teen cheezein return karo:** `(K, 2)` shape ka integer array jisme candidate pairs `i < j` hon, pages 0 se, `i` phir `j` se sorted; `K` estimates; `K` asli values. `K` 0 bhi ho sakta hai. Inputs ko mat badalna.
