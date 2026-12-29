Carrom board par queen ki positions ki value tile coding se seekho: board par `K` khiske hue grids.

**`board_values(W, H, w, h, K, log, asked, alpha, gamma)` likho.** Board `W` by `H` hai; saare tiles `w` by `h`. `log` integer array `(n, 5)`, `asked` `(m, 2)`. Saare tile weights 0 se shuru.

**Tiles** (har division neeche round hota hai). $k = 0, 1, \dots, K - 1$ ke liye grid $k$ ke shifts hain

$$X_k = \lfloor k \, w / K \rfloor, \quad Y_k = \lfloor ((3k) \bmod K) \, h / K \rfloor$$

aur $(x, y)$ column $\lfloor (x + X_k) / w \rfloor$, row $\lfloor (y + Y_k) / h \rfloor$ mein hai. To har place ke theek `K` tiles hain; uski value $v(x, y)$ unke weights ka **jod** hai.

**Seekhna.** Row `(x, y, r, x2, y2)`: queen $(x, y)$ par, stroke ne $r$ diya, ab $(x2, y2)$ par. Dono `-1` hon to queen pocket mein. Order mein:

1. $d = r + \gamma \, v(x2, y2) - v(x, y)$ abhi ke weights se; pocket ke baad $v(x2, y2)$ 0 hai.
2. $(x, y)$ ke `K` tiles mein se har ek mein $\frac{\alpha}{K} \, d$ jodo. Koi aur weight nahi badalta.

**Do cheezein return karo, har ek `m` lambi:** poore log ke baad har poochi place ki value, aur uske `K` tiles mein se kitne log ke kisi $(x, y)$ ke tile rahe hain (weight 0 ho tab bhi gino).
