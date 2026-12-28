Ek phool wali roz ek page likhti hai. Page $i$ par `d` numbers ka ek **note** $x_i$ hai (garmi, baarish, tyohaar waghairah) aur `c` tarah ke phoolon ki **sales** $v_i$. Har subah wo purane pages padhti hai: aaj ke note jaise pages zyada gine jaane chahiye, aur page jitne din peeche hai, har din ke liye ek tay price ghatta hai.

Din $i$ aur ek **pehle** ke din $j < i$ ke liye points hain

$$s_{ij} = x_i \cdot x_j - \text{price} \cdot (i - j)$$

jahan $x_i \cdot x_j$ dono notes ke products ka sum hai. Saare pehle ke dinon ke points weights bante hain jinka jod 1 hai:

$$w_{ij} = \frac{\exp(s_{ij})}{\sum_{k < i} \exp(s_{ik})}$$

Din $i$ ka jawab ye mix hai: $\sum_{j < i} w_{ij} v_j$, har tarah ke phool ke liye ek number. Aaj ka apna page use nahi hota. Pehle din ke liye koi purana page nahi hai: uska jawab saare zero hai.

Kai madadgaar wahi diary padhte hain, har ek ka apna price hai.

**`old_days_mix(notes, sales, prices)` likho.** `notes` shape `(n, d)` ka float array hai, `sales` shape `(n, c)` ka aur `prices` shape `(h,)` ka. Shape `(h, n, c)` ka array return karo: har price ke liye saare dinon ke jawab. Points hazaaron mein ho sakte hain. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
