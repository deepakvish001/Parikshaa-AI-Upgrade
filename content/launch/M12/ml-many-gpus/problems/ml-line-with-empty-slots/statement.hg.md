`S` machines (**sheds**) ki line me bate model ko simulate karo, aur finish time aur idle share batao.

Batch `m` parcels me kata hai; parcel `j` me `rows[j]` rows. Har parcel sheds 0, 1, ..., S−1 se **forward** jaata hai, aur baad me uska gradient sheds S−1, ..., 1, 0 se **backward** aata hai.

- Shed `s` parcel `j` forward me `setup[s] + rows[j] * fwd[s]` seconds leta hai, aur backward me `setup[s] + rows[j] * bwd[s]`.
- Shed `s` aur `s+1` ke beech belt dono taraf `belt[s]` seconds leti hai. Usme kitne bhi parcels saath ja sakte hain.
- Shed ek baar me ek parcel par, 0, 1, ..., m−1 order me, forward aur backward dono. Parcel aate hi aur shed free hote hi shuru karta hai.
- Aakhri shed apna pehla backward job **saare** forward jobs ke baad hi shuru karta hai. Saare forward parcels time 0 par shed 0 par wait karte hain.

Din tab khatam hota hai jab shed 0 aakhri backward job time `T` par poora kare. Idle share saare shed time ka wo hissa hai jisme kuch kaam nahi hua:

$$\text{idle} = 1 - \frac{\text{sum of all working seconds}}{S \cdot T}$$

**`line_day(rows, setup, fwd, bwd, belt)` likho.** Paanchon 1-D integer arrays: `rows` `m` length, baaki `S`. `belt` ki aakhri value kahin nahi jaati aur hamesha 0 hai. `T` aur idle share return karo. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
