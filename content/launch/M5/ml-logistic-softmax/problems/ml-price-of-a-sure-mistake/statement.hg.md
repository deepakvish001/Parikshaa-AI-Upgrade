`m` baarish-forecast models ko weighted log loss se score karo, unke raw scores se.

Din $i$ ke liye model $j$ ek **score** $z_{ij}$ deta hai, koi bhi number, jo baarish ka ye chance hai:

$$p_{ij} = \frac{1}{1 + e^{-z_{ij}}}$$

Guess ki **price** us chance ka minus natural logarithm hai jo **sach mein hui** baat ko diya: baarish wale din $-\log(p_{ij})$, sookhe din $-\log(1 - p_{ij})$.

Baarish wala din `rain` weight se aur sookha din `dry` se gina jaata hai. Model $j$ ka result uski prices ka **weighted average** hai:

$$L_j = \frac{c_1 \cdot \text{price}_{1j} + \dots + c_n \cdot \text{price}_{nj}}{c_1 + \dots + c_n}$$

jahan $c_i$ din $i$ ka weight hai. Saare weights ka jod 0 ho to har model ka result 0.

**`guess_prices(z, rained, rain, dry)` likho.** `z` ka shape `(n, m)`: har din ki row, har model ka column. `rained` ka shape `(n,)`, baarish wale din 1, sookhe 0. `rain` aur `dry` floats hain. **Results return karo**, shape `(m,)`. Scores 0 se bahut door ho sakte hain, aur har result phir bhi finite hai. Inputs mat badalna.
