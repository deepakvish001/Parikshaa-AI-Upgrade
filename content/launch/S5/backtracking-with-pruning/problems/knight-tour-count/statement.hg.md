Wo knight tours gino jo har sookhe square par theek ek baar jaate hain.

Board par `#` paani ka gadha hai aur `.` sookha square. Knight diye gaye sookhe square se shuru karta hai aur chess ke ghode jaisa koodta hai: ek disha me do square aur side me ek. Aisi zyada se zyada 8 kood hain. Kood gadhon ke upar se ja sakti hai; bas board ke andar sookhe square par utarna hai.

**Tour** start se koodon ka wo silsila hai jo **har sookhe square par theek ek baar** utre, kahin bhi khatam ho. Do tours alag hain agar kisi step par alag squares par utrein. Board me sirf start square ho to theek 1 tour hai. Koi tour na ho to `0` print karo.

**Har board ke liye tours ki ginti print karo.**

Recursive function `countTours(r, c, left)` likho (Python aur C me: `count_tours`):

- knight row `r`, column `c` par hai; ab tak ka raasta visited mark hai;
- `left` sookhe squares abhi unvisited hain;
- wo un sabko theek ek baar visit karne ke tareekon ki ginti lautata hai.

Square par koodo to mark karo, lautne par unmark. Jaldi ruko jab kisi unvisited sookhe square se ek kood door koi unvisited sookha square na ho aur wo aakhri bacha square na ho.

Is check ke saath har test me zyada se zyada `3 · 10^5` calls hain. Raaste me zyada se zyada 36 squares, to recursion zyada se zyada 37 gehri.
