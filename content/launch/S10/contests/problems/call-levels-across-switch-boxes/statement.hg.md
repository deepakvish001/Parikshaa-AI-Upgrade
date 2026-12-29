Box `1` se box `n` tak call le jaane ke sabse kam units nikaalo.

`n` switch boxes aur `m` two-way cables hain. Har cable ka ek **delay** `w` aur ek **level** `g` hai. Call ka ek signal level hai jo `0` se shuru hota hai. Level `g` wali cable se jaane ke liye signal level `g` hona chahiye:

- Level ko `x` se upar `g` tak **badhane** me `g - x` units lagte hain.
- Level **ghatana** free hai.

Level kisi bhi box par, agli cable me ghusne se pehle, badla ja sakta hai. Cable se jaane me `w` units lagte hain aur level `g` hi rehta hai.

**Sabse kam total units lautao, ya `-1` agar call box `n` tak pahunch hi nahi sakti.** Call kisi box ya cable se ek se zyada baar guzar sakti hai. End par level kuch bhi ho sakta hai.

Function `cheapestCall(n, cables)` likho (Python aur C me: `cheapest_call`).
