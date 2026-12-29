Ek road par shared jeeps chalti hain jiske stops `0` se `L` tak numbered hain. Tumhe bookings di hain; road ka sabse vyast hissa nikaalo.

Stop `s` aur stop `s + 1` ke beech ki road **stretch** `s` hai, yaani stretches `0` se `L - 1` tak hain. Ek booking teen numbers `c a b` hai: `c` passengers ka group stop `a` par chadhta hai aur stop `b` par utarta hai. Yaani group stretches `a` se `b - 1` tak baithta hai. Har stop par utarne wale naye chadhne walon se **pehle** utarte hain: stop `5` par utarne wala aur stop `5` par chadhne wala group kabhi ek saath jeep me nahi hote.

**Kisi ek stretch par sabse zyada passengers, itne passengers wala pehla stretch, aur theek itne wale stretches ki ginti print karo.**

`peakLoad(groups, L)` function likho (Python aur C me: `peak_load`) jo ye teen numbers lautaaye. `4 · 10^4` tak groups hain, har ek me `10^5` tak passengers, isliye load `2^31` paar kar sakta hai: 64-bit integers use karo. Har group ko uske har stretch me ek ek karke jodna bahut slow hai.
