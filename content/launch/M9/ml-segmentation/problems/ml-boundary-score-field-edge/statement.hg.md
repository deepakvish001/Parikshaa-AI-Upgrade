Predicted mask ke sirf kinaron ko sachche mask se, ek tolerance ke andar, score karo.

**Edge pixels.** 1-pixel edge pixel hai agar uske chaar side padosiyon mein se kam se kam ek 0 ho. Picture ke bahar 0 gina jaata hai, to pehli ya aakhri row ya column ke 1-pixels hamesha edge pixels hain.

**Doori** pixel centres ke beech Euclidean hai: $\sqrt{(r_1 - r_2)^2 + (c_1 - c_2)^2}$.

$T$ sachche edge pixels, $G$ guess wale aur tolerance $d$ ho, to pixel kisi set ke *near* hai agar set ka koi pixel **zyada se zyada** $d$ door ho (kuch use up nahi hota).

$$P = \frac{\text{pixels of } G \text{ near } T}{|G|} \qquad R = \frac{\text{pixels of } T \text{ near } G}{|T|} \qquad F = \frac{2 \cdot P \cdot R}{P + R}$$

- $P$ aur $R$ dono 0 hon to $F$ 0.
- Kisi mask mein edge pixel na ho to teeno 1.
- Sirf ek mask mein na ho to teeno 0.

**`edge_scores(truth, guess, ds)` likho.** Masks 0/1 integer arrays `(H, W)` hain, `ds` 1-D floats, `Q` tolerances kisi bhi order mein. `(Q, 3)` return karo: row `i` mein `ds[i]` ke liye $P$, $R$, $F$. Inputs ko mat badalna.

Masks mein 250000 pixels ho sakte hain, 1-pixels ke aadhe se zyada edge pixels, to saare pairs compare karna bahut slow hai.
