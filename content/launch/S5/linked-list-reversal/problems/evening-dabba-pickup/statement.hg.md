Har subah Dadar ka dabbawala Raju `n` stops ke ek fixed route par tiffin le jaata hai. Stops `1` se `n` tak numbered hain. Stop `h` subah ka pehla stop hai, aur har stop `i` ke liye, `next[i]` wo stop hai jahan Raju stop `i` ke baad jaata hai, ya `0` agar stop `i` aakhri hai. Stop `i` par wo `v[i]` dabbe chhodta hai.

Shaam ko Raju khaali dabbe ikatthe karta hai. Wo **wahi route ulta** chalta hai: subah ke aakhri stop se shuru karta hai aur pehle stop par khatam karta hai.

Jaise, agar subah ka route `7 1 3 4 7` dabbon wale stops par isi kram me jaata hai, to shaam ka route unhe `7 4 3 1 7` ke kram me jaata hai.

Tumhe kai routes milte hain. **Har route ke liye shaam ke kram me har stop ke dabbon ki ginti print karo.**

Ek function `reverseRoute(nxt, head)` likho (Python aur C me: `reverse_route`) jo **route ka har arrow ulta ghumaye** aur naya pehla stop lautaye. Ise ek loop se, ek pass me, links badal kar karo: nayi list mat banao. Tum pointers ya references ke saath asli nodes bana sakte ho, ya arrays `v` aur `nxt` use kar sakte ho jaise input unhe deta hai, jahan `0` `nullptr` / `null` ka kaam karta hai.

> **Note:** Stop numbers kram nahi batate. Stop `1` hamesha pehla nahi hota. `h` se `next` follow karo.
