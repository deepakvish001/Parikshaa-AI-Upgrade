Nainital ke paas pahaadon me shared jeeps ek lambi sadak par chalti hain jiske stops `0` se `L` tak numbered hain. Stop `s` aur stop `s + 1` ke beech ki sadak ko **stretch** `s` kehte hain, to stretches `0` se `L - 1` tak hain.

Bisht ji ek trip ki bookings lete hain. Booking teen numbers `c a b` hai: `c` passengers ka group stop `a` par chadhta hai aur stop `b` par utarta hai. To group stretches `a` se `b - 1` tak jeep me hai. Har stop par utarne wale passengers naye passengers ke chadhne se **pehle** utar jaate hain. Jo group stop `5` par utarta hai aur jo group stop `5` par chadhta hai, wo kabhi saath jeep me nahi hote.

Bisht ji ko sabse vyast stretch ke liye kaafi badi gaadi bhejni hai. **Kisi ek stretch par sabse zyada passengers ki ginti, utne passengers wala pehla stretch, aur kitne stretches par theek utne passengers hain, print karo.**

Function `peakLoad(groups, L)` likho (Python aur C me: `peak_load`) jo ye teen numbers lautaye. `4 · 10^4` tak groups hain jinme `10^5` tak passengers hain, to load `2^31` paar kar sakta hai: 64-bit integers lo. Group ko uske har stretch par, ek-ek stretch karke jodna bahut dheema hai.
