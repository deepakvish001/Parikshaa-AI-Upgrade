Har din ki sales ko pehle ke dinon ki sales ke softmax-weighted mix se predict karo, purane dinon par penalty ke saath.

**`old_days_mix(notes, sales, prices)` likho.** `notes` `(n, d)`: har din ka note $x_i$. `sales` `(n, c)`: sales $v_i$. `prices` `(h,)`: har helper ki ek. Din $i$ aur **pehle** wale din $j < i$ ke liye:

$$s_{ij} = x_i \cdot x_j - \text{price} \cdot (i - j)$$

Din $i$ ke weights ka jod 1 hota hai:

$$w_{ij} = \frac{\exp(s_{ij})}{\sum_{k < i} \exp(s_{ik})}$$

Din $i$ ka jawab $\sum_{j < i} w_{ij} v_j$ hai. Aaj ka apna page use nahi hota. Pehle din ka koi purana page nahi: sab zeros.

**`(h, n, c)` array return karo**: har price ke liye saare dinon ke jawab. Points hazaaron mein ho sakte hain. Inputs ko mat badalna.
