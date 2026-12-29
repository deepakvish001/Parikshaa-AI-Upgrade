Ek match minute `0` se minute `T` tak chalta hai. Har student ek tay shift me film kar sakta hai. Kam se kam kitne students chahiye taaki match ke har pal koi camera chal raha ho, wo nikaalo.

Student `i` ek **shift** `[l, r)` me free hai: minute `l` se minute `r` tak, aur minute `r` par chala jaata hai. Chuna gaya student poori shift film karta hai.

Ek shift minute `r` par khatam ho aur doosri usi minute `r` par shuru ho, to koi gap nahi. Agli shift 1 minute bhi der se shuru ho, to us minute me koi film nahi karta. Shift minute `T` ke baad bhi khatam ho sakti hai. Kai students ki shift ek jaisi ho sakti hai.

**Har match ke liye, kam se kam kitne students chunne honge taaki minute `0` se minute `T` tak har pal camera ho, wo print karo. Kisi bhi chunaav se na ho sake to `-1` print karo.**

`fewestCameras(shifts, T)` function likho (Python aur C me: `fewest_cameras`) jo ek match ka ye number lautaaye. `5 · 10^4` shifts hon to har camera chunte waqt saari shifts dobara check karna bahut slow hai.
