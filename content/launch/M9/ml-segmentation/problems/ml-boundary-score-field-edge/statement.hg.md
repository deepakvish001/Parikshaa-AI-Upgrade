Ek tractor khet ke us kinare par chalta hai jo model ne satellite photo par banaya. Map ke lagbhag saare pixels asli khet jaise ho sakte hain aur phir bhi kinara kharaab ho sakta hai, isliye team **sirf kinaron** ko score deti hai, aur chhoti doori maaf karti hai.

**Edge pixels.** Mask ka 1 wala pixel edge pixel hai agar uske saath side baantne wale chaar pixels mein se kam se kam ek 0 ho. Picture ke bahar sab kuch 0 gina jaata hai, isliye pehli ya aakhri row ya column ka 1 wala pixel hamesha edge pixel hai.

**Doori.** Do pixels ke beech ye unke centres ke beech ki seedhi line hai: $\sqrt{(r_1 - r_2)^2 + (c_1 - c_2)^2}$, jahan $r$ rows aur $c$ columns hain.

$T$ asli mask ke edge pixels hain, $G$ guess ke, aur $d$ **tolerance** hai. Pixel kisi set ke *paas* hai agar set ka kam se kam ek pixel **zyada se zyada** $d$ doori par ho. Kai pixels ek hi pixel ke paas ho sakte hain; koi pixel kharch nahi hota.

$$P = \frac{\text{pixels of } G \text{ near } T}{|G|} \qquad R = \frac{\text{pixels of } T \text{ near } G}{|T|} \qquad F = \frac{2 \cdot P \cdot R}{P + R}$$

Yahan $|G|$ aur $|T|$ edge pixels ki ginti hain, $P$ precision hai, $R$ recall aur $F$ boundary score.

- Agar $P$ aur $R$ dono 0 hain, to $F$ 0 hai.
- Agar kisi bhi mask mein edge pixel nahi hai, to teeno 1 hain.
- Agar sirf ek mask mein koi edge pixel nahi hai, to teeno 0 hain.

**`edge_scores(truth, guess, ds)` likho.** Dono masks `(H, W)` shape ke 0 aur 1 wale integer arrays hain, aur `ds` kisi bhi kram mein `Q` tolerances ka 1-D float array hai. `(Q, 3)` shape ka array return karo: row `i` mein `ds[i]` ke liye $P$, $R$, $F$. Inputs ko mat badalna.

Masks mein 250000 pixels ho sakte hain aur 1 wale pixels mein se aadhe se zyada edge pixels ho sakte hain, isliye har edge pixel ko har doosre se milana bahut dheema hai.
