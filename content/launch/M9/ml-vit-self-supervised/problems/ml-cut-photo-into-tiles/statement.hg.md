Image ko patches mein kaato, har patch ek flat row (**token**), aur wapas jodo.

Photo `(H, W, C)` hai; tile `ph` × `pw` pixels, aur `H`, `W` inke multiples hain.

$$N = \frac{H}{ph} \cdot \frac{W}{pw}, \qquad L = ph \cdot pw \cdot C$$

Order:

- **Tiles:** upar wali tiles ki row left se right, phir agli.
- **Tile ke andar:** pixel rows upar se, har ek left se right, ek pixel ke saare `C` channels saath.

**Do functions likho.**

- `cut_tiles(photo, ph, pw)` `(H, W, C)` leta hai aur tokens `(N, L)` deta hai.
- `join_tiles(tokens, H, W, ph, pw)` `(N, L)` leta hai aur photo `(H, W, C)` deta hai; `C` `tokens` ke shape se nikaalo.

Tiles aur photo square hon zaroori nahi.
