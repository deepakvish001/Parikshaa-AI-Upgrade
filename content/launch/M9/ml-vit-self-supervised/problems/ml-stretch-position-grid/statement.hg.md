Ek model ne `gh` rows aur `gw` columns ki tiles mein kati satellite photos padhna seekha. Har tile ki jagah ke liye usne `D` numbers ki ek row seekhi, us tile ki **position**. Uski position table mein sabse upar ek aur row hai, class token ke liye, jiski photo mein koi jagah nahi hoti.

Ab photos badi hain aur `nh` rows aur `nw` columns ki tiles deti hain. Dobara training koi nahi chahta, isliye positions ke grid ko naye size tak **kheencha** jaata hai.

Dono grid ek hi photo ko dhakte hain. Maano har position apni tile ke **beech** mein khadi hai. Nayi row `i` (0 se ginkar) ka beech, purani rows mein naapa hua, ye hai

$$u = \left(i + \frac{1}{2}\right) \cdot \frac{gh}{nh} - \frac{1}{2}$$

`u` 0 se neeche ho to 0 ban jaata hai, aur `gh - 1` se upar ho to `gh - 1` ban jaata hai. Naye column `j` ke liye jagah `v` isi tarah `gw` aur `nw` se milti hai.

Nayi position `(u, v)` ke aas paas ki chaar purani positions ka **bilinear** mel hai. $a$ matlab `u` ko neeche round karo aur $f = u - a$, aur $b$ matlab `v` ko neeche round karo aur $g = v - b$. Tab

$$new = (1-f)(1-g) \cdot P_{a,b} + (1-f) \, g \cdot P_{a,b+1} + f (1-g) \cdot P_{a+1,b} + f g \cdot P_{a+1,b+1}$$

Grid ke bahar ki purani row ya column kabhi nahi chahiye: tab uska hissa 0 hota hai. `D` mein se har number alag se milaya jaata hai. Koi side chhoti ho tab bhi yahi niyam hai: sirf ye chaar padosi gine jaate hain, koi extra smoothing nahi.

**`stretch_positions(table, old, new)` likho.** `table` ka shape `(1 + gh * gw, D)` hai: row 0 class token hai, phir tiles row by row aati hain, har row baayein se daayein. `old` jodi `(gh, gw)` hai aur `new` jodi `(nh, nw)`. Nayi table return karo, shape `(1 + nh * nw, D)`, usi kram mein, row 0 bina badle.
