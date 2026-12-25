Ek office me `n` switch boxes aur `m` two-way cables hain. Ek call box `1` se shuru hoti hai aur use box `n` tak pahunchna hai. Har cable ka ek **delay** `w` aur ek **level** `g` hai.

Call ka ek signal level hota hai. Wo level `0` se shuru hota hai. Level `g` wali cable se jaane ke liye us waqt signal level `g` hona chahiye:

- Level ko `x` se upar `g` tak **badhane** me `g - x` units lagte hain.
- Level **ghatana** free hai.

Level kisi bhi box par, agli cable me ghusne se pehle, badla ja sakta hai. Cable se jaane me `w` units lagte hain aur level `g` hi rehta hai.

**Call ko box `1` se box `n` tak le jaane ke sabse kam total units batao, ya `-1` agar wo pahunch hi nahi sakti.** Call kisi box ya cable se ek se zyada baar guzar sakti hai. End par level kuch bhi ho sakta hai.

Function `cheapestCall(n, cables)` likho (Python aur C me: `cheapest_call`) jo ye number lautaye.
