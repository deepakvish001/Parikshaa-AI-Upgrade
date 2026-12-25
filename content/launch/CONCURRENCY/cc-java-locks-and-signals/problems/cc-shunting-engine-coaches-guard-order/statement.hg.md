Ek shunting yard `t` trains banata hai, ek ke baad ek. Train `i` mein pehle ek engine, phir `c[i]` coaches, phir ek guard van. Kisi train mein ek bhi coach na ho, ye ho sakta hai.

Kaam teen threads karte hain. Ek thread sirf engine lagata hai, ek sirf coach, ek sirf guard van. Ye kisi bhi order mein start ho sakte hain.

**Class `Shunting` likho.**

- `Shunting(int[] coaches)`: `coaches[i]` train `i` ke coaches ki ginti hai.
- `void engine(Runnable place)`: engine thread ise `t` baar call karta hai.
- `void coach(Runnable place)`: coach thread ise har coach ke liye ek baar call karta hai.
- `void guard(Runnable place)`: guard thread ise `t` baar call karta hai.

Teeno methods `throws InterruptedException` hain. Har call ko apni baari tak rukna hai, phir `place.run()` theek ek baar chalana hai. Trains order mein nikalti hain: engine, uske saare coaches, guard van, phir agla engine.

Class ke aas paas ka program likha hua hai. Agar threads atke reh jaayein to wo `STUCK` print karta hai.
