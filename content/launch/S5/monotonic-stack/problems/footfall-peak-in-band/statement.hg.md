Gupta ji Lucknow railway station ke paas mithai ki dukaan chalate hain. Lagaatar `n` dinon tak unhone footfall likha, yaani kitne customers aaye: `f[1], ..., f[n]`.

Woh **stretches** dekhte hain: lagaatar dinon ke block `l..r` jahan `l ≤ r`. Stretch ka **peak** uske dinon me sabse bada footfall hai. Gupta ji stretch ko **steady** kehte hain agar uska peak band `lo..hi` ke andar ho: `lo ≤ peak ≤ hi`. `lo` se neeche ka peak matlab dheema hafta; `hi` se upar ka peak matlab counter kam se kam ek baar bhar gaya.

**Steady stretches ki ginti, aur unke peaks ka jod print karo.**

Function `steadyStretches(f, lo, hi)` (Python aur C me: `steady_stretches`) likho jo dono numbers lautaye. Stretch ek din ka bhi ho sakta hai. Agar stretch ke kai din uska peak footfall share karein, to bhi stretch ek hi baar gina jaata hai aur uska peak ek hi baar judta hai. `10^5` dinon ke saare `5 · 10^9` stretches dekhna bahut dheema hai; stack se har din ka hissa gino. Dono jawab `2^31` paar kar sakte hain, isliye 64-bit integers lo.
