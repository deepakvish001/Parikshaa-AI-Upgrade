Raipur ka inter-school cricket final local cable channel par live dikhaya ja raha hai. Match minute `0` se minute `T` tak chalta hai. Beech ke har pal par kam se kam ek camera chalna chahiye.

School ke media club me `n` students hain jo camera pakad sakte hain. Student `i` ek **shift** `[l, r)` ke liye free hai: minute `l` se minute `r` tak. Minute `r` par student chala jaata hai. Jo student chuna jaata hai wo poori shift film karta hai.

Agar ek shift minute `r` par khatam hoti hai aur doosri usi minute `r` par shuru hoti hai, to handover smooth hai: koi pal bina camera ke nahi rehta. Par agar agli shift 1 minute bhi der se shuru ho, to us minute me koi film nahi karta.

Koi shift minute `T` ke baad tak chal sakti hai; ye theek hai. Kai students ki shift ek jaisi ho sakti hai.

**Har match ke liye sabse kam students print karo jinhe chunne par minute `0` se minute `T` tak ke har pal par camera ho. Agar students ka koi bhi chunaav ye nahi kar sakta, to `-1` print karo.**

Function `fewestCameras(shifts, T)` likho (Python aur C me: `fewest_cameras`) jo ek match ke liye ye number lautaye. Har chune gaye camera ke liye saari shifts dobara check karna bahut dheema hai jab `5 · 10^4` shifts hon.
