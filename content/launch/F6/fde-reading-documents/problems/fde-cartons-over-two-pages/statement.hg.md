Packing list ke har page ki table ko maal ki ek list mein jodo, aur chhape hue jod jaancho.

Customs broker ka reader har page ko alag table bana kar deta hai. Page badalne par kati row, `Taps, chrome` aur phir `and brass, half inch`, ka doosra hissa kho gaya.

**`join_pages(pages)` likho.** Page rows ki list hai. Row mein teen text cells hain: carton, goods, pieces, siron par space ke bina.

Saare pages ki rows kram se lo. Har row par **pehla** rule jo fit ho wahi lagta hai. Rule 1, 2 aur 4 mein capital letters se fark nahi padta.

1. **Maal nahi.** Teeno cells khaali hain, ya carton cell `carton` hai, yaani page ki heading: row chhod do.
2. **Chhapa hua jod.** Goods cell `carried forward`, `brought forward` ya `total` hai: ye maal ki row nahi. Iske pieces ab tak ki saari maal ki rows ke pieces ka jod na hon, saare pages mila kar, to ye page shaq wala hai.
3. **Row ka baaki hissa.** Pieces cell khaali hai: goods ka text ek space ke baad pichhli maal ki row ke goods mein jodo, pichhle page par ho tab bhi.
4. **Maal.** Baaki har row. Uska carton cell khaali, `"` ya `do` ho to carton pichhli maal ki row wala hai.

Ek dict **return karo** jisme ho:

- `rows`: `{"carton", "goods", "pieces"}` ki list, jisme `pieces` number hai;
- `doubt`: shaq wale pages ke numbers chhote se bade, har ek ek baar. Pehle page ka number 1 hai.
