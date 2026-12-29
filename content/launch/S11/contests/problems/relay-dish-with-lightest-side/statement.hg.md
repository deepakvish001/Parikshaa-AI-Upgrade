`n` satellites `n - 1` laser links se jude hain, to kisi bhi do ke beech theek ek raasta hai. Satellite `i` har ghante `w_i` units data banata hai.

Control software ek satellite par chalta hai, aur sirf badi dish wala satellite use chala sakta hai. Agar wo `s` par chale, to saara data `s` ki taraf behta hai. `s` ke kisi link ka **load** un saare satellites ka total data hai jinka `s` tak ka raasta us link se jaata hai. `s` ka **strain** uske links ka sabse bada load hai (link na ho to `0`). `s` ka apna data kisi link se nahi jaata.

**Dish wala wo satellite chuno jiska strain sabse chhota ho.** Agar kai barabar hon, to sabse chhota number lo.

Function `best_station(n, w, dish, links)` likho jo satellite aur uska strain lautaye.
