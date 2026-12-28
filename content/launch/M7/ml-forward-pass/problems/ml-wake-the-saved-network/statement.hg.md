Shillong mein Ishaan ke hostel ke door sensors ek chhota trained network chalate hain. Jagah bachane ke liye use chip mein numbers ki ek flat list ki tarah likha gaya. Use wapas banao aur chalao.

Network mein `m` layers hain. `sizes` mein `m + 1` whole numbers hain: input size, phir har layer ke units ki ginti. Layer `k` ke liye, ginti 0 se, input size `sizes[k]` hai aur units `sizes[k+1]` hain.

List `flat` mein layers ek ke baad ek rakhi hain. Ek layer ke liye usme ye hai:

1. uske unit 0 ke saare weights, har input ka ek, phir unit 1 ke saare weights, aur aise hi aage;
2. phir har unit ka ek bias, par **sirf tab** jab `has_bias[k]` 1 ho. Agar 0 ho, to layer mein bias nahi hai aur list seedhe agli layer par chali jaati hai.

`X` ka shape `(n, sizes[0])` hai, har example ki ek row. Har layer, aakhri bhi, apne se pehle wali layer ki table $A$ leti hai aur deti hai

$$Z = A W + b, \quad A_{next} = f(Z)$$

jahan $W$ ka shape `(inputs, units)` hai, $b$ mein har unit ka ek number hai, aur $f$ layer ka **activation** hai, jo har number par lagta hai. Uska naam `acts[k]` mein hai:

- `linear`: $f(z) = z$
- `relu`: $f(z) = \max(0, z)$
- `tanh`: hyperbolic tangent
- `sigmoid`: $f(z) = \frac{1}{1 + \exp(-z)}$

**`run_saved(flat, sizes, acts, has_bias, X)` likho.** Aakhri layer ka output return karo, shape `(n, sizes[m])`. List ki lambai hamesha bilkul sahi hoti hai. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
