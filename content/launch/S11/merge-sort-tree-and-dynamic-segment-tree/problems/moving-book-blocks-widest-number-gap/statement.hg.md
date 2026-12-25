Ek university library `n` purani kitabein `s` store rooms me rakhti hai, number `1` se `s`. Har kitab ka apna accession number hai, aur do kitabon ka number kabhi same nahi.

Staff rooms ko moves me theek karta hai. Move `u v a b` me room `u` ki **har** wo kitab, jiska accession number `a` se `b` tak (dono shaamil) hai, room `v` me chali jaati hai. Ho sakta hai ek bhi kitab na jaaye, ya saari chali jaayein.

Catalogue clerk ko khaali jagahon ki fikar hai. Ek room ki kitabon ke numbers badhte kram me likho. Room ka **gap** is list me do padosi numbers ka sabse bada antar hai. Do se kam kitabon wale room ka gap `0` hai.

**Har move ke baad room `u` ka gap aur room `v` ka gap batao.**

Function `widestGaps(s, books, moves)` likho (Python aur C me: `widest_gaps`). `books` me `(room, number)` pairs hain aur `moves` me `(u, v, a, b)`. Ye har move ke liye gaps ki ek pair order me lautata hai.
