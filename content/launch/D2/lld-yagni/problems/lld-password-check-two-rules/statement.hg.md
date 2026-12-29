**`PasswordChecker` class ko dobaara likho** taaki wo password ki har problem ek saath bataaye, aur do pages ek hi waqt par alag niyam rakh sakein.

Starter ka code ek page ke liye chalta hai. Usme poora rule engine hai: naam aur priority wale rules, aur ek table jo saare checkers share karte hain. Rules sirf do hain. Engine pehle fail hone wale rule par ruk jaata hai, aur doosra checker pehle wale ka rule badal deta hai.

- `PasswordChecker(least)`: kam se kam `least` characters wale passwords ka checker. Checkers ek doosre ko nahi chhedte.
- `problems(password)` words ki nayi list return karta hai. Usme `short` hota hai jab password mein `least` se kam characters hain, aur `no-digit` jab uska koi bhi character `0` se `9` tak ka digit nahi hai. Dono sach hon to dono words list mein hain, `short` pehle. Achhe password ke liye list khaali hai.
- `isGood(password)` true return karta hai jab password mein koi problem nahi hai.

List caller ki hai. Program print karne ke baad usme apna ek word jodta hai. Agle jawab mein wo word nahi hona chahiye.

Starter ki baaki classes rakhna zaroori nahi hai. Python mein method ka naam `is_good` hai.
