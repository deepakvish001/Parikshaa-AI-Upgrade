Tum highway ke **band** hisson ka record rakhte ho, metres me. Aise operations process karo jo road band karte hain, kholte hain, ya kisi point ke baare me poochhte hain.

Stretch `[l, r)` point `l` se point `r` tak ki road hai: point `l` andar hai, point `r` nahi.

- `C l r`: road `[l, r)` **band**. Uska kuch hissa pehle se band ho sakta hai.
- `O l r`: road `[l, r)` wapas **khuli**. Uske andar ki band road khul jaati hai; bahar ki band road band hi rehti hai. `[l, r)` ka kuch hissa pehle se khula ho sakta hai.
- `Q p`: kya point `p` band hai, aur hai to kis band stretch me?

Jo band road overlap ya **touch** karti hai wo ek band **stretch** hai: `[100, 250)` aur `[250, 400)` ek stretch `[100, 400)` hain. Uske andar `[150, 200)` kholne se wo `[100, 150)` aur `[200, 400)` me toot jaata hai.

**Har `C` aur har `O` ke baad band stretches ki ginti aur kul band lambai print karo. Har `Q p` par wo band stretch `a b` print karo jisme point `p` hai, ya `-1` agar point `p` khula hai.**

`closureRegister(ops)` function likho (Python me: `closure_register`; C me: `close_road` aur `open_road`, sawaal ka jawab `main` me) jo har operation ke liye ek line de. `2 · 10^4` lines hon to har line par band stretches ki poori list dobara banana bahut slow hai.
