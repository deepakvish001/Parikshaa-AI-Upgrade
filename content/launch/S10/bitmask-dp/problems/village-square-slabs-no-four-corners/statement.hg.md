Grid ko ek cell wale aur do cell wale patthron se bharne ke tareeke gino, jisme chaar alag patthar kisi point par na milein.

- Grid me `r` rows, `c` columns hain. `#` cell me ped hai aur wo waisa hi rehta hai. Har `.` cell par theek ek patthar.
- **Chhota patthar** ek cell. **Lamba slab** do cells jinki ek side saanjhi (aade ya khade). Patthar ek doosre ya ped par nahi.
- Niyam: **chaar alag patthar ek point par kabhi na milein.** Yani har bina ped wale `2 × 2` block ke andar kam se kam ek lamba slab poora ho. Ped wale block par niyam nahi.

**Tareeke gino.** Do tareeke alag agar kisi cell ka patthar alag ho: ek me akela, doosre me joda, ya alag cell ke saath. Ginti modulo `1000000007` print karo.

Function `countPavings(r, c, grid)` likho (Python aur C me: `count_pavings`).
