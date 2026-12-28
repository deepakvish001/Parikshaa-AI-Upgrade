Model ek shed ke liye bahut bada hai, isliye uski layers line mein khade `S` sheds mein baanti gayi hain. Batch ko `m` parcels mein kaata jaata hai; parcel `j` mein `rows[j]` rows hain. Har parcel sheds 0, 1, ..., S−1 se **forward** jaata hai, aur baad mein uska gradient sheds S−1, ..., 1, 0 se **backward** lautta hai.

- Shed `s` ko parcel `j` ke forward kaam mein `setup[s] + rows[j] * fwd[s]` seconds lagte hain, aur backward mein `setup[s] + rows[j] * bwd[s]` seconds.
- Shed `s` aur shed `s+1` ke beech ki belt dono taraf `belt[s]` seconds leti hai. Us par kitne bhi parcels ek saath chal sakte hain.
- Shed ek samay par ek hi parcel par kaam karta hai, 0, 1, ..., m−1 ke kram mein, forward aur backward dono mein. Parcel aa gaya ho aur shed khaali ho, to kaam turant shuru hota hai.
- Aakhri shed apna pehla backward kaam apne **saare** forward kaam ke baad hi shuru karta hai. Time 0 par saare forward parcels shed 0 par khade hain.

Din tab khatam hota hai jab shed 0 aakhri backward kaam pura karta hai, time `T` par. Idle share sheds ke kul time ka wo hissa hai jisme koi kaam nahi hua:

$$\text{idle} = 1 - \frac{\text{sum of all working seconds}}{S \cdot T}$$

**`line_day(rows, setup, fwd, bwd, belt)` likho.** Paanchon 1-D integer arrays hain: `rows` ki length `m` hai, baaki ki length `S`. `belt` ki aakhri value kahin nahi jaati aur hamesha 0 hai. `T` aur idle share return karo. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
