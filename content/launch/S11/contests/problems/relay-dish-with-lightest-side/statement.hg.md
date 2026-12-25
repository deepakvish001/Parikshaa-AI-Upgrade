Ek constellation me `n` satellites hain jo `n - 1` laser links se jude hain, isliye kisi bhi do ke beech theek ek raasta hai. Har ghante satellite `i`, `w_i` units data banata hai.

Control software ek hi satellite par chalta hai. Use sirf badi dish wala satellite chala sakta hai. Agar wo satellite `s` par chale, to saara data `s` ki taraf behta hai aur `s` ke links se hokar pahunchta hai. `s` ke kisi link ka **load** un saare satellites ka total data hai jinka `s` tak ka raasta us link se jaata hai. `s` ka **strain** uske links ka sabse bada load hai (link na ho to `0`). `s` ka apna data kisi link se nahi jaata.

**Dish wala wo satellite chuno jiska strain sabse chhota ho.** Agar kai barabar hon, to sabse chhote number wala lo.

Function `best_station(n, w, dish, links)` likho jo satellite aur uska strain lautaye.
