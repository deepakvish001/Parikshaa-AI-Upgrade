Ek printing press ki saamne wali deewar par `n` lamps ek line me hain, number `1` se `n`. Sab band hain. `m` switches hain. Switch `j`, `left[j]` se `right[j]` tak har lamp ko flip karta hai: jalta hua band ho jaata hai, band wala jal jaata hai.

Bijli ki kharabi se switches `k` baar dabte hain. Har baar `m` switches me se ek barabar chance se chuna jaata hai, pehle wale dabne se independent. Wahi switch dobara bhi chun sakta hai.

**Glowing stretch** paas-paas ke jalte lamps ka sabse bada block hai. **`k` baar dabne ke baad glowing stretches ki expected ginti nikaalo**, modulo `998244353`.

Jawab ek fraction `P/Q` hai. `P · Q⁻¹ mod 998244353` print karo, jahan `Q⁻¹` wo number hai jiske liye `998244353` ke modulo me `Q · Q⁻¹ = 1` ho.

Function `glowingStretches(n, k, left, right)` likho (Python aur C me: `glowing_stretches`).
