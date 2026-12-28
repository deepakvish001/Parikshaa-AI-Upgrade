Ek drone khet ke upar kai photos leta hai. Har photo mein koi khambon ke upari sire par nishaan lagata hai. Ek photo khambe ki taraf sirf ek ray deti hai; do ya zyada photos uski jagah tay karti hain. Nishaan thode galat hain, isliye rays theek ek jagah nahi milti.

Har photo ki ek 3 × 4 **camera matrix** $P$ hai. Wo jagah $(X, Y, Z)$ ko pixel $(a/c, b/c)$ par le jaati hai, yahan $(a, b, c) = P(X, Y, Z, 1)$. $P$ ka multiple bhi wahi pixels deta hai, aur di gayi matrices ka **size aur sign kuch bhi** ho sakta hai.

Pehle har $P$ ko ek roop mein lao. Use uski aakhri row ke pehle teen numbers ki length se divide karo; phir, agar uske left 3 × 3 hisse ka determinant negative hai, to uske saare numbers ka sign badlo. Ab $c$ **depth** hai: jagah camera ke kitna saamne hai, peeche ho to negative.

Khambe ki jagah wo $(X, Y, Z)$ hai jiska ye sum, use dikhane wali photos par, sabse kam ho; $(u, v)$ us photo ka nishaan hai:

$$\sum \left((u\,c - a)^2 + (v\,c - b)^2\right)$$

**`locate_poles(cams, marks, shown)` likho.** `cams` ki shape `(m, 3, 4)` hai, `marks` ki `(n, m, 2)`, aur `shown` shape `(n, m)` ka boolean array hai: kya khamba `i` photo `j` mein mark hua hai? Jo nishaan shown nahi hain unmein `-1, -1` hai aur unka koi matlab nahi. Teen arrays return karo:

- status, integers, shape `(n,)`: `0` agar 2 se kam photos khamba dikhati hain; `1` agar jagah ki depth **use dikhane wali har photo** mein 0 se zyada hai; warna `2`, yaani galat match;
- jagah, shape `(n, 3)`, status 0 ke liye `0, 0, 0`. Status 2 mein bhi jagah batani hai;
- pixel error, shape `(n,)`, status 0 ke liye `0`: khamba dikhane wali photos par, nishaan aur jagah ke pixel ke beech ki doori ke square ke mean ka root.

Inputs ko mat badalna. Function ke aas paas ka program cases padhta hai aur result print karta hai.
