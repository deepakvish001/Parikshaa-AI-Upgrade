Sunrise Colony ki gully cricket team apna batting order scorebook ke peeche ek chain ki tarah likhti hai. `n` batters hain, aur har ek `1` se `n` tak ka jersey number pehenta hai. `h` opening batter ka jersey number hai, aur har batter `i` ke liye, `next[i]` wo batter hai jo batter `i` ke baad aata hai, ya `0` agar batter `i` sabse aakhir me khelta hai.

Match se pehle captain Ishaan pitch dekh kar tay karta hai ki pehle `k` batters **ulte kram** me aayenge. Pehle `k` ke baad wale batters apni jagah rakhte hain.

Jaise, agar order `3 6 1 5 4 2` hai aur `k = 4`, to naya order `5 1 6 3 4 2` hai.

Tumhe kai batting orders milte hain. **Har ek ke liye naye order me jersey numbers print karo.**

Ek function `reverseFirstK(nxt, head, k)` likho (Python aur C me: `reverse_first_k`) jo pehle `k` batters ke **arrows ulte ghumaye**, purane opening batter ko order ke baaki hisse se jode, aur naya opening batter lautaye. Nayi list mat banao: links badlo. Tum pointers ya references ke saath asli nodes use kar sakte ho, ya array `nxt` jaise input deta hai, jahan `0` `nullptr` / `null` ka kaam karta hai.

> **Note:** Arrow ulta ghumana chain ke baaki hisse tak pahunchne ka akela raasta mita deta hai. Abhi wale batter ka `next` uska arrow ghumane se **pehle** save karo.
