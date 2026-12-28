Drone se li gayi khet ki photo ek aise model ko padhni hai jo sirf **rows ki list** leta hai. Isliye photo ko tiles mein kaata jaata hai, aur har tile ko seedha bichha kar numbers ki ek row banayi jaati hai. Aisi row ko **token** kehte hain.

Photo ka shape `(H, W, C)` hai: `H` pixel rows, `W` pixel columns, `C` channels (rang). Ek tile `ph` pixel oonchi aur `pw` pixel chaudi hai. `H`, `ph` ka multiple hai aur `W`, `pw` ka multiple hai, isliye kuch bachta nahi. Tokens ki ginti aur har token ki lambai ye hai

$$N = \frac{H}{ph} \cdot \frac{W}{pw}, \qquad L = ph \cdot pw \cdot C$$

Kram tay hai:

- **Tiles:** sabse upar wali tile row baayein se daayein, phir uske neeche wali tile row.
- **Tile ke andar:** upar se ek ek pixel row, har row baayein se daayein, aur har pixel ke saare `C` channels ek saath.

**Do functions likho.**

- `cut_tiles(photo, ph, pw)` shape `(H, W, C)` ka array leta hai aur tokens return karta hai, shape `(N, L)`.
- `join_tiles(tokens, H, W, ph, pw)` wapas jaata hai: shape `(N, L)` ka array leta hai aur photo return karta hai, shape `(H, W, C)`. `C` ko `tokens` ke shape se nikalo.

Tile ka square hona zaroori nahi, photo ka bhi nahi. Functions ke aas paas ka program har case mein inmein se ek ko bulata hai aur result print karta hai.
