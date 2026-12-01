Mumbai me ek tiffin dabba ghar se office ke beech kai baar haath badalta hai. `n` hand-off points hain, `1` se `n` tak numbered. Point `i` ka ek area code `val[i]` hai, aur wo har dabbe ko point `nxt[i]` ki taraf bhejta hai. Agar `nxt[i]` `0` hai, to point `i` ek **last stop** hai: dabba wahin deliver hota hai.

Do dabbe points `x` aur `y` se shuru hote hain. Har ek arrows ke peeche chalta hai jab tak kisi last stop tak na pahunche.

**Har test ke liye `YES` print karo agar dono dabbe ek hi last stop par khatam hote hain, warna `NO`.**

"Ek hi last stop" matlab ek hi **point number**, ek hi area code nahi. Do alag points ka area code ek ho sakta hai, jaise ek area ke do offices ka ek hi PIN code hota hai. Yahi do nodes ki tulna aur unki values ki tulna ka fark hai, jaise do Java references par `==`.

Points arrays me rakhe nodes hain: `val[i]` node `i` ki value hai, aur `nxt[i]` uska arrow, jahan `0` matlab null. Tum arrays par chal sakte ho, ya pointers (C++) ya references (Java) wale asli nodes bana sakte ho.

Function `lastNode(start, nxt)` likho (Python aur C me: `last_node`). Ye `start` se pahunche last stop ka number lautata hai. Phir do last stops ki tulna karo.

Kuch baatein dhyan me rakho:

- `x` se raasta aur `y` se raasta kabhi loop nahi karte.
- Raaston ki lambai alag ho sakti hai, aur wo beech me kahin mil sakte hain.
- `x` aur `y` ek hi point ho sakte hain, aur shuruaat khud pehle se last stop ho sakti hai.
