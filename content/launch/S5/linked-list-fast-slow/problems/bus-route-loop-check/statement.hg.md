Bus route "agla stop" links se diya hai. Stops `1` se `n` numbered hain; `next[i]` stop `i` ke baad wala stop hai, ya depot ke liye `0`, aur wo kisi bhi stop ko point kar sakta hai, khud `i` ko bhi. Bus stop `h` se shuru hoti hai.

**Har route map ke liye `YES` print karo agar bus hamesha ghoomti rahegi, aur `NO` agar depot pahunchti hai.**

`hasLoop(nxt, head)` function likho jo loop par `true` lautaaye. `O(1)` extra memory use karo: route par chalne wale do markers, "visited" array nahi. Asli nodes bana sakte ho, ya arrays par hi kaam karo; array wale tareeke me index pointer ka aur `0`, `nullptr` / `null` ka kaam karta hai.

> **Note:** Loop ka `h` se guzarna zaroori nahi. Jin stops tak bus kabhi nahi pahunchti unse fark nahi padta, chahe unme loop ho.
