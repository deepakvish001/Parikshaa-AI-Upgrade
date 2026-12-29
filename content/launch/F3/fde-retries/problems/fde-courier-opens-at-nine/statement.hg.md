Ek darzi ki dukaan raat ko pickup book karti hai. Din mein courier kehta hai "120 second baad aao". Raat ko uska desk band hota hai, aur usi header mein ek date hoti hai. Date dekh kar dukaan ka program crash ho gaya. Jaldi ki marammat ne dukaan ke computer ki ghadi use ki, jo saat minute peeche hai, aur program galat time par wapas aaya.

**`wait_seconds(headers, now)` likho.** `headers` text ka dict hai, jiske naam chhote letters mein hain; `now` dukaan ki apni ghadi hai, 1970-01-01 00:00:00 UTC se ab tak ke poore seconds. Return karo ki kitne second rukna hai.

`headers["retry-after"]` dekho, uske aas paas ke spaces hata kar:

- **Sirf digits 0 se 9**: utne hi seconds.
- **Date**, jaise `Tue, 29 Dec 2026 09:00:00 GMT`: courier ke abhi ke time se us date tak ke seconds. Courier ka abhi ka time header `date` hai, isi form mein likha hua. `date` na ho to `now` use karo. Agar wo date nikal chuki hai, to `0` return karo.
- **Gayab, ya kuch aur**, aisi date bhi jo hoti hi nahi: `None` return karo. Tab call karne wala apne waits use karta hai.
