Ek dabbawale ka `n` stops ka route linked list hai. Stop `i` par wo `v[i]` dabbe deta hai. Shaam ko wo **usi route par ulta** chalta hai. **Har route ke liye shaam ke order me har stop ke dabbe print karo.** Jaise subah `7 1 3 4 7` ho to shaam `7 4 3 1 7`.

Stops `1` se `n` numbered hain. Stop `h` subah ka pehla stop hai, aur `next[i]` stop `i` ke baad wala, ya `0` agar `i` aakhri hai. `h` se `next` follow karo: stop numbers order nahi batate.

`reverseRoute(nxt, head)` function likho (Python aur C me: `reverse_route`) jo **har arrow ulta kar de** aur naya pehla stop lautaaye. Loop se, ek hi pass me, links badal kar karo: nayi list mat banao. Asli nodes bana sakte ho, ya arrays `v` aur `nxt` hi use karo, jahan `0`, `nullptr` / `null` ka kaam karta hai.
