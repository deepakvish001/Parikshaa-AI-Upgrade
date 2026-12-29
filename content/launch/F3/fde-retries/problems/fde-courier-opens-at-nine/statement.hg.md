Courier ka Retry-After header padho aur batao ki kitne second rukna hai.

Ek darzi ki dukaan raat ko pickup book karti hai. Din mein courier kehta hai "120 second baad aao"; raat ko usi header mein ek date hoti hai, aur us par dukaan ka program crash ho gaya. Dukaan ki apni ghadi saat minute peeche hai, isliye us par bhi bharosa nahi kar sakte.

**`wait_seconds(headers, now)` likho.**

- `headers`: text ka dict, jiske naam chhote letters mein hain.
- `now`: dukaan ki apni ghadi, 1970-01-01 00:00:00 UTC se ab tak ke poore seconds.

`headers["retry-after"]` lo, aas paas ke spaces hata kar. **Rukne ke seconds return karo:**

- **Sirf digits 0 se 9**: utne hi seconds.
- **Date**, jaise `Tue, 29 Dec 2026 09:00:00 GMT`: courier ke abhi ke time se us date tak ke seconds. Courier ka abhi ka time header `date` hai, isi form mein likha hua. `date` na ho to `now` use karo. Wo date nikal chuki ho to `0` return karo.
- **Gayab, ya kuch aur**, aisi date bhi jo hoti hi nahi: `None` return karo. Tab call karne wala apne waits use karta hai.
