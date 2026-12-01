Nagpur ke paas national highway par maintenance control room us sadak ka register rakhta hai jo **band** hai. Sadak par points metres me naape jaate hain. Stretch `[l, r)` point `l` se point `r` tak ki sadak hai: point `l` usme hai, point `r` nahi.

Din bhar register me teen tarah ki lines ek ke baad ek likhi jaati hain:

- `C l r`: sadak `[l, r)` **band** hoti hai. Isse fark nahi padta ki uska koi hissa pehle se band tha.
- `O l r`: sadak `[l, r)` phir se **khulti** hai. Uske andar ki band sadak khul jaati hai; uske bahar ki band sadak band rehti hai. `[l, r)` ka koi hissa pehle se khula ho sakta hai.
- `Q p`: ek driver point `p` ke baare me poochhta hai. Kya wo band hai, aur agar haan, to wo kis band stretch me hai?

Jo band sadak overlap karti hai ya **chhooti** hai, wo ek band **stretch** banati hai: saath band hue `[100, 250)` aur `[250, 400)` ek stretch `[100, 400)` hain. Uske andar `[150, 200)` kholne se wo do stretches me toot jaata hai, `[100, 150)` aur `[200, 400)`.

**Har `C` aur har `O` ke baad band stretches ki ginti aur kul band lambai print karo. Har `Q p` ke liye wo band stretch `a b` print karo jisme point `p` hai, ya `-1` agar point `p` khula hai.**

Function `closureRegister(ops)` likho (Python me: `closure_register`; C me: `close_road` aur `open_road`, sawaal ka jawab `main` me) jo har operation ki ek line de. Har line ke liye band stretches ki poori list dobara banana bahut dheema hai jab `2 · 10^4` lines hon.
