Har mark kiye point ke liye batao ki wo camera picture mein kahan padta hai, agar padta hai.

Point **homogeneous** form $(x, y, z, w)$ mein diya hai:

- $w \ne 0$ ho to jagah $(x/w, y/w, z/w)$ hai ($w$ negative ho sakta hai);
- $w = 0$ ho to wo direction $(x, y, z)$ mein anant door hai.

Camera `centre` ($C$) par hai; rotation matrix `R` ki rows uski right, down aur forward directions hain. Jagah $P$ ke camera coordinates $R(P - C)$ hain, direction $d$ ke $R d$; unhe $(X, Y, Z)$ kaho. 3 × 3 matrix `K` ke saath:

$$u = \frac{K_{00} X + K_{01} Y + K_{02} Z}{Z}, \quad v = \frac{K_{11} Y + K_{12} Z}{Z}$$

Har point ka status:

- `0`, **saamne nahi**: $Z \le$ `near` wali jagah, ya $Z \le 0$ wali direction. Uska pixel `0, 0` report hota hai;
- `2`, **dikha**: saamne, $0 \le u <$ `width` aur $0 \le v <$ `height`;
- `1`, **picture ke bahar**: saamne lekin dikha nahi. Uska pixel phir bhi report hota hai.

**`lot_to_pixels(K, R, centre, points, width, height, near)` likho.** `points` `(n, 4)` hai. Statuses ka `(n,)` integer array aur pixels `u, v` ka `(n, 2)` float array return karo. Inputs ko mat badalna.
