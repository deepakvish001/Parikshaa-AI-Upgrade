`n` batters ka batting order ek linked list hai. **Pehle `k` batters ko ulta karo; baaki apni jagah. Har order ke liye naye order me jersey numbers print karo.** Jaise `3 6 1 5 4 2`, `k = 4` ke saath, `5 1 6 3 4 2` banta hai.

Batters ke jersey numbers `1` se `n` hain. `h` opening batter hai, aur `next[i]` batter `i` ke baad wala, ya `0` agar `i` aakhir me aata hai.

`reverseFirstK(nxt, head, k)` function likho (Python aur C me: `reverse_first_k`) jo pehle `k` ke **arrows ulte kare**, purane opener ko baaki order se jode, aur naya opener lautaaye. Nayi list mat banao: links badlo. Asli nodes bana sakte ho, ya `nxt` hi use karo, jahan `0`, `nullptr` / `null` ka kaam karta hai.

> **Note:** Arrow ulta karte hi aage ka ekmatra raasta toot jaata hai. Arrow ghumane se **pehle** abhi wale batter ka `next` save karo.
