Ek flat list se network ke weights kholo aur forward pass chalao.

Isme `m` layers hain. `sizes` mein `m + 1` numbers: input size, phir har layer ke units. Layer `k` (0 se) ka input size `sizes[k]` aur units `sizes[k+1]`.

`flat` mein layers ek ke baad ek. Ek layer ke liye:

1. unit 0 ke saare weights, har input ka ek, phir unit 1 ke, aur aage;
2. phir har unit ka ek bias, **sirf tab** jab `has_bias[k]` 1 ho.

Har layer, aakhri bhi, pichhli layer se $A$ leti hai ($A$ shuru mein `X` `(n, sizes[0])`):

$$Z = A W + b, \quad A_{next} = f(Z)$$

$W$ ka shape `(inputs, units)`, aur $f$ `acts[k]` mein:

- `linear`: $f(z) = z$
- `relu`: $f(z) = \max(0, z)$
- `tanh`: hyperbolic tangent
- `sigmoid`: $f(z) = \frac{1}{1 + \exp(-z)}$

**`run_saved(flat, sizes, acts, has_bias, X)` likho.** Aakhri layer ka **output return karo**, shape `(n, sizes[m])`. List ki lambai theek sahi hoti hai. Inputs mat badalna.
