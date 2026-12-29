`n` kitabein `s` store rooms me hain, number `1` se `s`, aur do kitabon ka accession number kabhi same nahi. Move `u v a b` me room `u` ki **har** wo kitab, jiska number `a` se `b` tak (dono shaamil) hai, room `v` me chali jaati hai. **Har move ke baad room `u` ka gap aur room `v` ka gap batao.**

- Ho sakta hai ek bhi kitab na jaaye, ya saari chali jaayein.
- Ek room ki kitabon ke numbers badhte kram me likho. Room ka **gap** is list me do padosi numbers ka sabse bada antar hai.
- Do se kam kitabon wale room ka gap `0` hai.

Function `widestGaps(s, books, moves)` likho (Python aur C me: `widest_gaps`). `books` me `(room, number)` pairs hain aur `moves` me `(u, v, a, b)`. Ye har move ke liye gaps ki ek pair order me lautata hai.
