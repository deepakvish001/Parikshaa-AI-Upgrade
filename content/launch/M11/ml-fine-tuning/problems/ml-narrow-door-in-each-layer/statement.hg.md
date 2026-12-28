Ek help desk trained network ko frozen rakhta hai aur uski `L` layers mein har ek ke baad ek chhota trainable hissa, ek **door**, lagata hai. Saari layers ki width `d` rehti hai. Door `d` numbers ko `k` numbers mein dabata hai, phir wapas `d` mein kholta hai, aur result ko andar aayi cheez mein jod deta hai.

Ek input column $x$ ke liye layer $l$ do steps mein chalti hai:

$$h = \text{relu}(W_l x + b_l)$$

$$x_{\text{next}} = h + U_l \, \text{relu}(D_l h)$$

Yahan $\text{relu}(z) = \max(z, 0)$ har number ke liye hai. $W_l$ ki shape `(d, d)` hai aur $b_l$ mein `d` numbers hain; dono frozen hain. $D_l$ ki shape `(k, d)` hai aur $U_l$ ki `(d, k)`; dono train hote hain. `k` har layer mein alag ho sakta hai. Agli layer ko $x_{\text{next}}$ milta hai, aur aakhri wala hi output hai.

**`through_layers(X, layers)` likho.** `X` ki shape `(n, d)` hai, har row mein ek input. `layers` tuples `(W, b, D, U)` ki list hai, pehli layer pehle. Isi kram mein teen cheezein return karo:

1. outputs, shape `(n, d)`;
2. trained numbers ka **share**: `D` aur `U` matrices ke saare numbers, divided by `W`, `b`, `D`, `U` sabke saare numbers;
3. **drift**: in outputs aur akele frozen network ke outputs ke beech ka sabse bada absolute farq, saare inputs aur jagahon par. Akele frozen network mein har layer sirf $h$ deti hai aur koi door nahi hota.

Inputs ko mat badalna. Function ke aas paas ka program cases padhta hai aur result print karta hai.
