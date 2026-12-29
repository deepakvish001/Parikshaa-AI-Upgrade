Stops `1` se `n` numbered hain. Bus stop `i` se stop `nxt[i]` jaati hai; `nxt[i]` `0` ho to route wahin khatam. Bus stop `s` se shuru hoti hai. Ya to wo `nxt = 0` wale stop tak pahunchti hai, ya stops ke loop me ghus kar hamesha ghoomti hai.

Loop wale route ke liye dhoondo:

- **entry**: loop ka pehla stop jahan bus pahunchti hai;
- **closer**: loop ka wo stop jiska arrow entry par wapas aata hai.

**Har route ke liye entry aur closer space se alag print karo, ya route khatam hota ho to `-1`.**

Stops ek array me nodes hain: `nxt[i]` node `i` ka `next` hai, aur `0`, `nullptr` / `null` ka kaam karta hai. Array par chal sakte ho ya asli nodes bana sakte ho.

Do functions likho:

- `loopEntry(nxt, s)` (Python aur C me: `loop_entry`) entry lautaaye, ya loop na ho to `-1`;
- `loopCloser(nxt, entry)` (Python aur C me: `loop_closer`) closer lautaaye.

- Loop `s` se hi shuru ho sakta hai, aur stop khud ko point kar sakta hai (tab entry aur closer same stop hain).
- Kai stops ek hi stop ko point kar sakte hain. Jin tak pahunchte hi nahi wo kahin bhi point kar sakte hain, entry par bhi.
- Sirf kuch variables use karne ki koshish karo, size `n` ka array nahi. Do pointers se ho jaata hai.
