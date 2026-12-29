Sound par matrix `A` ko `k` baar lagao, har step ke baad dobara scale karo.

Sound `n` numbers ki list hai, negative bhi ho sakte hain. Deewaarein sound $x$ ko $Ax$ bana deti hain, jahan `A` fixed `n × n` table hai. **Loudness** uske numbers me sabse bada **size** hai:

$$\text{loud}(x) = \max_i |x_i|$$

Pehle taali ko uski apni loudness se divide karo. Phir ye `k` baar karo:

1. echo $w = Ax$ nikaalo;
2. uski loudness, yaani **growth** $g = \text{loud}(w)$, likh lo;
3. agla sound $x = w / g$ hai.

Loudness kabhi negative nahi hoti, to signs khud kabhi mat palatna.

Echo me sab zeros aa jaayein to jawab `n` zeros wala sound aur growth `0` hai.

**`echo(A, clap, k)` likho.** `clap` lambai `n` ka float array hai.

**Aakhri sound `x` aur aakhri growth `g` return karo.**

Aas paas ka program cases padhta hai aur results print karta hai.
