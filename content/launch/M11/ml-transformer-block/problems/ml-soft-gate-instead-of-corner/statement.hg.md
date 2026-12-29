Transformer feed-forward layer ke teen versions likho; `kind` batata hai kaunsa. Purane bend $\max(0, z)$ me 0 par tez kona hai aur usse neeche 0, hota hai; ye smooth wale use karte hain.

`x` ki shape `(n, d)` hai: `n` words rows me, har ek me `d` numbers. Bias nahi.

**`gelu`** aur **`gelu_tanh`**: middle size $h = 4d$ hai, aur $y = g(x A) \cdot C$ jahan $A$ ki shape `(d, h)` aur $C$ ki `(h, d)`. Bend $g$ number dar number chalta hai:

$$\text{gelu}: \ g(z) = \frac{z}{2} \cdot \left(1 + \text{erf}\left(\frac{z}{\sqrt{2}}\right)\right)$$

$$\text{gelu\_tanh}: \ g(z) = \frac{z}{2} \cdot \left(1 + \tanh\left(\sqrt{\frac{2}{\pi}} \cdot (z + 0.044715\, z^3)\right)\right)$$

`erf` error function hai; Python me `math.erf` hai, ek baar me ek number ke liye.

**`swiglu`**: ek aadha gate banata hai, doosra aadha usme se guzarta hai. $G$ aur $V$ shape `(d, h)`, $C$ shape `(h, d)` aur $\odot$ number dar number product ho, to

$$y = \left(s(x G) \odot (x V)\right) C \qquad s(z) = \frac{z}{1 + e^{-z}}$$

Teen matrices do se mehengi hain, isliye $h$ chhota hai: $8d / 3$ ko **neeche round** karke whole number lo, phir `multiple` ke sabse paas wale multiple tak **upar** jao (pehle se multiple ho to wahi).

**`soft_layer(x, kind, multiple, weights)` likho.** `x` float64 array hai, `kind` string, `multiple` whole number jise sirf `swiglu` use karta hai. `weights` ek flat float64 array hai jisme saari matrices ek ke baad ek, har ek row dar row: $A, C$ ya $G, V, C$. $h$ aur `(n, d)` shape ka $y$ array return karo. `x` guna weights ke numbers size me 1000 paar kar sakte hain, phir bhi answer sahi hona chahiye. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
