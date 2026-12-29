Ek customs broker packing lists page by page padhta hai. Har page ek saaf table ban kar aata hai, par tables ko kisi ne joda nahi. Port par officer ne carton 14 khola aur usme brass taps mile jo kisi list mein nahi the. Page 1 par row thi `Taps, chrome`, aur page 2 uske baaki hisse se shuru hua: `and brass, half inch`.

**`join_pages(pages)` likho.** Page rows ki list hai, aur row mein teen text cells hain: carton, goods, pieces. Cells ke siron par space nahi hai. Saare pages ki rows kram se lo. Har row par **pehla** rule jo fit ho wahi lagta hai; rule 1 aur 2 mein capital letters se fark nahi padta:

1. **Maal nahi.** Teeno cells khaali hain, ya carton cell `carton` hai, yaani wo heading jo har page dohraata hai: ise chhod do.
2. **Chhapa hua jod.** Goods cell `carried forward`, `brought forward` ya `total` hai: ye maal ki row nahi hai. Iske pieces ab tak ki saari maal ki rows ke pieces ka jod hone chahiye, saare pages mila kar. Aisa na ho to ye page shaq wala hai.
3. **Row ka baaki hissa.** Pieces cell khaali hai: goods ka text ek space ke baad pichhli maal ki row ke goods mein jodo, chahe wo row pichhle page par ho.
4. **Maal.** Baaki har row maal ki nayi row hai. Uska carton cell khaali, `"` ya `do` ho to maal usi carton mein hai jisme pichhli maal ki row ka hai.

Aisa dict return karo jisme `rows` ho, `{"carton", "goods", "pieces"}` ki list jisme `pieces` number hai, aur `doubt`, shaq wale pages ke numbers chhote se bade, har ek ek baar. Pehle page ka number 1 hai.
