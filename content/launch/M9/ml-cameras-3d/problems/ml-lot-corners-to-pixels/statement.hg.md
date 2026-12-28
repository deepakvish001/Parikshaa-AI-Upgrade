Khambe par laga camera ek parking lot dekh raha hai. Lot ke har nishaan wale point ke liye batana hai ki wo picture mein kahan girta hai, agar girta hai to.

Point chaar numbers $(x, y, z, w)$ se diya hai, ye uska **homogeneous** roop hai:

- agar $w \ne 0$, to wo jagah $(x/w,\ y/w,\ z/w)$ hai. Yahan $w$ negative bhi ho sakta hai;
- agar $w = 0$, to wo direction $(x, y, z)$ mein infinitely door hai, jaise seedhi sadak ka door wala sira.

Camera `centre` ($C$) par khada hai, aur rotation matrix `R` ki rows uski right, down aur forward directions hain. Jagah $P$ ke camera coordinates $R\,(P - C)$ hain, aur direction $d$ ke $R\,d$. Result ko $(X, Y, Z)$ kaho. Pixel 3 × 3 matrix `K` se milta hai:

$$u = \frac{K_{00} X + K_{01} Y + K_{02} Z}{Z}, \quad v = \frac{K_{11} Y + K_{12} Z}{Z}$$

Har point ko ek status milta hai:

- `0`, **saamne nahi**: jagah jiska $Z \le$ `near`, ya direction jiska $Z \le 0$. Iska pixel `0, 0` likha jaata hai;
- `2`, **dikhta hai**: saamne hai, aur $0 \le u <$ `width` aur $0 \le v <$ `height`;
- `1`, **picture ke bahar**: saamne hai, par dikhta nahi. Iska pixel phir bhi batana hai.

**`lot_to_pixels(K, R, centre, points, width, height, near)` likho.** `points` ki shape `(n, 4)` hai. Statuses ka integer array, shape `(n,)`, aur pixels `u, v` ka float array, shape `(n, 2)`, return karo. Inputs ko mat badalna. Function ke aas paas ka program cases padhta hai aur result print karta hai.
