Farhan jaanna chahta hai ki carrom board par queen ka jagah $(x, y)$ par hona kitna achha hai. Board `W` guna `H` millimetre ka hai, isliye table ke liye jagahein bahut zyada hain, aur paas paas ki jagahein lagbhag ek jaisi achhi hoti hain. Wo board par `K` grids bichhata hai, sabki tiles `w` guna `h` ki hain, aur har grid thodi **khiski hui** hai. Har grid ki har tile ka apna weight hai, shuru mein 0.

**Ek jagah ki tiles.** Saare numbers poore hain, aur har division neeche ki taraf round hota hai. $k = 0, 1, \dots, K - 1$ ke liye grid $k$ itni khiski hai

$$X_k = \lfloor k \, w / K \rfloor, \quad Y_k = \lfloor ((3k) \bmod K) \, h / K \rfloor$$

aur jagah $(x, y)$ usme column $\lfloor (x + X_k) / w \rfloor$ aur row $\lfloor (y + Y_k) / h \rfloor$ mein hai. Isliye har jagah ki theek `K` tiles hain, har grid mein ek. Uski value $v(x, y)$ in `K` weights ka **sum** hai.

**Seekhna.** Log ki row `(x, y, r, x2, y2)` hai: queen $(x, y)$ par thi, ek stroke ne $r$ points diye, aur ab wo $(x2, y2)$ par hai. Ye dono `-1` hon to queen pocket mein hai aur aage kuch nahi aata. Har row ke liye, kram se:

1. Surprise $d = r + \gamma \, v(x2, y2) - v(x, y)$ hai, weights jaise abhi hain unhi se. Pocket ke baad $v(x2, y2)$ 0 gina jaata hai.
2. $(x, y)$ ki `K` tiles mein se har ek ke weight mein $\frac{\alpha}{K} \, d$ judta hai. Baaki saare weights wahi rehte hain, un tiles ke bhi jo sirf $(x2, y2)$ ki hain.

**Sawaal.** Har poochi gayi jagah ke liye Farhan ko poore log ke baad ki value chahiye, aur ye ki uski `K` tiles mein se kitni kabhi log ke kisi $(x, y)$ ki tile thi. Ye ginti batati hai ki value par kitna bharosa karein. Jo tile seekh chuki hai wo gini jaati hai chahe uska weight 0 ho.

**`board_values(W, H, w, h, K, log, asked, alpha, gamma)` likho.** `log` `(n, 5)` shape ka integer array hai, `asked` `(m, 2)` shape ka. `m` values aur `m` counts return karo.
