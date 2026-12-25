Ek library mein `s` shelves hain, number `0` se `s - 1`. Har shelf ka apna `ReentrantLock` hai. Ek job ko kuch shelves chahiye, aur wo tabhi chal sakti hai jab thread ke paas un **sab** ke lock hon. Kai librarians (threads) ek saath kaam karte hain.

**Class `Librarian` likho**, constructor `Librarian(ReentrantLock[] shelves)` aur do methods ke saath. Dono mein `ids` mein alag alag shelf numbers kisi bhi order mein hote hain.

- `void work(int[] ids, Runnable job)` tab tak rukta hai jab tak `ids` ke saare lock na mil jaayen, `job` ek baar chalata hai, aur lock chhod deta hai.
- `boolean tryWork(int[] ids, Runnable job)` **kabhi nahi rukta**. Agar koi lock doosre thread ke paas hai to turant `false` deta hai aur job nahi chalti. Warna lock pakad kar `job` ek baar chalata hai, lock chhodta hai aur `true` deta hai.

Dono par do niyam hain. Har liya hua lock chhodna hai, job exception phenke tab bhi (exception caller tak jaati hai). Aur jin do jobs ki koi shelf common nahi, wo **ek saath** chal sakni chahiye.

Class ke aas paas ka program likha hua hai. Wo do librarians ko saath chalata hai, kuch shelves busy rakhta hai, aur kuch jobs fail karta hai. Agar sab ruk jaayen to `STUCK` print karta hai.
