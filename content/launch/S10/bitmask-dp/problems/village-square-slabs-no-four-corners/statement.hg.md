Ransi gaon apna chowk paka kar raha hai. Chowk `r` rows aur `c` columns ki grid hai. `#` wale cell me purana ped hai aur wo waisa hi rehta hai. Har `.` cell par theek ek patthar lagna chahiye.

Do tarah ke patthar hain: **chhota patthar** ek cell dhakta hai, aur **lamba slab** do cells dhakta hai jinki ek side saanjhi hai (aade ya khade). Patthar ek doosre par nahi chadhte aur ped ko nahi dhakte.

Buzurgon ka ek niyam hai: **chaar alag patthar ek point par kabhi na milein.** Yaani har `2 × 2` cells ka block dekho jisme koi ped nahi hai. Kam se kam ek lamba slab poora us block ke andar hona chahiye. Ped wale block par koi niyam nahi.

**Gino ki chowk kitne tareekon se paka ho sakta hai.** Do tareeke alag hain agar kisi cell ka patthar alag hai, yaani ek me akela aur doosre me joda hua, ya alag cell ke saath joda. Ginti modulo `1000000007` print karo.

Function `countPavings(r, c, grid)` likho (Python aur C me: `count_pavings`).
