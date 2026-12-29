Bulbs ki string ek linked list hai. Bulbs `1` se `n` numbered hain, har ek ka colour `1` se `100` tak. `h` plug ke paas wala bulb hai, aur `next[i]` bulb `i` ke theek baad wala, ya `0` agar `i` aakhri hai. Colour `v` ke saare bulbs fuse hain. **Har string se unhe hatao aur plug se aakhir tak bache bulbs ke numbers print karo, ya koi na bache to `EMPTY`.**

`removeAll(col, nxt, head, v)` function likho (Python aur C me: `remove_all`) jo colour `v` ka har bulb nikaale aur pehla bacha bulb, ya `0`, lautaaye. Asli nodes bana sakte ho, ya arrays par hi kaam karo; array wale tareeke me index pointer ka aur `0`, `nullptr` / `null` ka kaam karta hai.

> **Note:** Shuru ke bulbs bhi fuse ho sakte hain, to head badalta hai. Pehle ke aage ek **dummy** bulb rakhne se ye baaki cases jaisa ho jaata hai.
