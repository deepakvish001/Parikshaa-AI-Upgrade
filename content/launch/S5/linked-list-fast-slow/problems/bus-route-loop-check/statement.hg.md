Ramgarh ki nayi school bus ka route plan ajeeb hai. Har stop par ek chhota board hai jo sirf ek baat kehta hai: bus **agla** kis stop par jaati hai. Kuch boards par `0` likha hai, matlab "is stop ke baad depot wapas jao". Stops `1` se `n` tak numbered hain, aur board kisi bhi stop ki taraf point kar sakta hai: bade number wala, chhote number wala, ya wahi stop.

`h` wo stop hai jahan se bus shuru hoti hai. Har stop `i` ke liye, `next[i]` `i` ke baad wala stop hai, ya depot ke liye `0`.

Driver Pappu bhaiya shuru karne se pehle jaanna chahte hain: kya wo kabhi depot pahunchenge, ya hamesha unhi stops ke chakkar lagate rahenge?

**Har route map ke liye, `YES` print karo agar `h` se shuru hone wali bus hamesha ghoomti rehti hai, aur `NO` agar wo depot pahunchti hai.**

Ek function `hasLoop(nxt, head)` likho jo loop ke liye `true` lautaye. `O(1)` extra memory use karo: route follow karne wale do marker, "visited" array nahi. Tum pointers ya references ke saath asli nodes bana sakte ho, ya input jaise arrays deta hai unhi par kaam kar sakte ho; array wale tareeke me ek index pointer ka kaam karta hai aur `0` `nullptr` / `null` ka.

> **Note:** Loop ka `h` se guzarna zaroori nahi. Bus pehle kuch stops paar kar sakti hai aur uske baad hi ghoomna shuru kare. Jin stops tak bus kabhi nahi pahunchti unse fark nahi padta, bhale unke boards ek loop banayein.
