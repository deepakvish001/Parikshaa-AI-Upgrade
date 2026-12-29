Tree ka wo allowed node dhoondho jahan se sabki total weighted distance sabse kam ho.

`n` gaon `n - 1` sadkon se jude hain, to kisi bhi do gaon ke beech theek ek raasta hai. Gaon `1` ko chhod kar har gaon `i` se gaon `parent[i]` tak `length[i]` km ki sadak hai. Gaon `i` me `viewers[i]` film ke shaukeen hain.

Cinema sirf khaali plot wale gaon me ban sakta hai: `plot[i]` `1` hai agar gaon `i` me plot hai, warna `0`. Kam se kam ek gaon me plot hai. Kisi gaon ki **travel cost** har viewer ke gaon se wahan tak ki doori ka jod hai.

**Plot wala wo gaon return karo jiski travel cost sabse kam hai.** Agar kai gaon ki yahi ho, to sabse chhota gaon number lo.

Function `cinemaSpot(n, parent, length, viewers, plot)` likho (Python aur C me: `cinema_spot`) jo gaon aur uski travel cost lautaye.
