**Sabse pehla second batao jab cart station `n` par ho, ya `-1` agar wo kabhi nahi pahunch sakta.**

- `n` stations `m` lanes se jude hain, lane dono taraf chalti hai. Cart second `0` par station `1` par hai.
- Ek cleaning robot `L` lambai ka tay tour dohrata hai: second `s` par wo station `p[s mod L]` par hota hai. Wo apni alag rails se chalta hai, to uska agla station koi bhi ho sakta hai.

Har second cart inme se ek kaam karta hai:

- ek lane par chalkar padosi station jata hai;
- wahin rukta hai, sirf agar us station par **parking bay** hai.

Cart kabhi robot se nahi milna chahiye:

- kisi bhi second (second `0` bhi) par dono ek station par nahi hone chahiye;
- wo ek doosre ko paar nahi kar sakte: jab cart `u` se `v` jaye, to usi second me robot `v` se `u` nahi jana chahiye.

Function `fastestCart(n, bay, edges, patrol)` likho (Python aur C me: `fastest_cart`).
