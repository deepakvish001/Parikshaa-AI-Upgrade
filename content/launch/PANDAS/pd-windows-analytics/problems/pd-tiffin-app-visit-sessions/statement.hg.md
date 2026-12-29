Har user ke app events ko visits me baanto aur summary banao.

`df` me columns `user`, `minute`, `action` (`view`, `cart` ya `pay`) hain. Rows **time se sorted nahi** hain. Ek user ke **same minute** wale events apni rows ke order me hue.

Ek user ke events, time ke order me, **visits** me kaate jaate hain. Nayi visit user ke pehle event par shuru hoti hai, aur tab bhi

- jab user ke pichhle event se `gap` minutes se **zyada** ho gaye hon (theek `gap` minutes par wahi visit rehti hai), aur
- `pay` ke theek baad wale event par, chahe wo kitni bhi jaldi aaye.

Visit ki **length** uske aakhri event ka minute minus pehle event ka minute hai. Visit **paid** hai agar usme `pay` hai.

**`visit_summary(df, gap)` likho.** Har user ki ek row wala **DataFrame return karo**, **users alphabetical order me**, columns `user`, `visits` (visits ki ginti), `paid` (paid visits ki ginti) aur `longest` (visit ki sabse badi length).
