Tumhe roz ka footfall `f[1], ..., f[n]` diya hai. **Stretch** lagaatar din `l..r` (`l ≤ r`) hai, aur uska **peak** usme sabse bada footfall. Wo **steady** hai agar peak band `lo..hi` ke andar ho: `lo ≤ peak ≤ hi`.

**Steady stretches ki ginti aur unke peaks ka sum print karo.**

`steadyStretches(f, lo, hi)` function likho (Python aur C me: `steady_stretches`) jo dono lautaaye. Stretch ek din ka bhi ho sakta hai. Kai dino ka footfall peak ho to bhi stretch ek baar gino aur peak ek baar jodo. `10^5` dino ke saare `5 · 10^9` stretches dekhna bahut slow hai: stack se har din ka hissa gino. Dono jawab `2^31` paar kar sakte hain, isliye 64-bit integers use karo.
