Transformer ki feed-forward layer har shabd ko chauda karti hai, numbers ko modti hai aur phir patla karti hai. Purana mod $\max(0, z)$ 0 par ek tez kona banata hai. Naye models ek naram mod lete hain. Is layer ke teen roop likho; `kind` batata hai kaunsa.

`x` ka shape `(n, d)` hai: `n` shabd rows mein, har ek mein `d` numbers. Koi bias nahi hai.

**`gelu`** aur **`gelu_tanh`**: beech ka size $h = 4d$ hai, aur $y = g(x A) \cdot C$, jahan $A$ ka shape `(d, h)` aur $C$ ka `(h, d)` hai. Mod $g$ har number par alag lagta hai:

$$\text{gelu}: \ g(z) = \frac{z}{2} \cdot \left(1 + \text{erf}\left(\frac{z}{\sqrt{2}}\right)\right)$$

$$\text{gelu\_tanh}: \ g(z) = \frac{z}{2} \cdot \left(1 + \tanh\left(\sqrt{\frac{2}{\pi}} \cdot (z + 0.044715\, z^3)\right)\right)$$

`erf` error function hai; Python mein ye `math.erf` hai, jo ek baar mein ek number leta hai.

**`swiglu`**: ek hissa gate banata hai, doosra hissa us gate se guzarta hai. $G$ aur $V$ ka shape `(d, h)` hai, $C$ ka `(h, d)`, aur $\odot$ ka matlab number dar number guna:

$$y = \left(s(x G) \odot (x V)\right) C \qquad s(z) = \frac{z}{1 + e^{-z}}$$

Teen matrices do se mehnge padte, isliye $h$ chhota hai: $8d / 3$ ko **neeche** ke whole number tak lao, phir `multiple` ke sabse paas wale multiple tak **upar** jao (pehle se multiple ho to wahi raho).

**`soft_layer(x, kind, multiple, weights)` likho.** `x` float64 array hai, `kind` ek string, `multiple` ek whole number jo sirf `swiglu` mein kaam aata hai. `weights` ek flat float64 array hai jisme saare matrices ek ke baad ek hain, har ek row dar row: $A, C$ ya $G, V, C$. $h$ aur shape `(n, d)` ka array $y$ return karo. `x` guna weights ke numbers 1000 se bhi bade ho sakte hain, tab bhi jawab sahi hona chahiye. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
