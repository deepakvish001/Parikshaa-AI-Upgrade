Frozen network ko uski har `L` layers ke baad ek chhote trainable **adapter** (darwaza) ke saath chalao, aur batao ki kitna train hota hai aur wo kitna hatta hai.

Saari layers ki width `d` rehti hai. Adapter `d` numbers ko `k` me dabata hai, phir `d` me kholta hai, aur result ko andar aaye hue me jodta hai. Ek input column $x$ ke liye layer $l$ do steps me chalti hai:

$$h = \text{relu}(W_l x + b_l)$$

$$x_{\text{next}} = h + U_l \, \text{relu}(D_l h)$$

Yahan har number ke liye $\text{relu}(z) = \max(z, 0)$. $W_l$ ki shape `(d, d)` hai aur $b_l$ me `d` numbers; dono frozen. $D_l$ ki shape `(k, d)` aur $U_l$ ki `(d, k)` hai; dono train hote hain. `k` har layer me alag ho sakta hai. Agli layer ko $x_{\text{next}}$ milta hai, aur aakhri wala output hai.

**`through_layers(X, layers)` likho.** `X` ki shape `(n, d)` hai, har row me ek input. `layers` tuples `(W, b, D, U)` ki list hai, pehli layer pehle. Is order me teen cheezein return karo:

1. outputs, shape `(n, d)`;
2. trained numbers ka **share**: `D` aur `U` matrices ke saare numbers, bhaag `W`, `b`, `D`, `U` sab ke saare numbers;
3. **drift**: in outputs aur sirf frozen network (jahan har layer bas $h$ deti hai, adapter nahi) ke outputs ke beech saare inputs aur jagahon par sabse bada absolute farak.

Inputs ko mat badalna. Function ke aas paas ka program cases padhta hai aur result print karta hai.
