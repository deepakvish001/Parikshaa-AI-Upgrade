Rota par repeat hone wale links ke saath theek `n` minute ke routes gino.

- `m` servers hain. Call ek server par hoti hai aur har minute us minute me khule link par **theek ek hop** leti hai. Link ek taraf, server `i` se `j`; khud se khud wala link matlab call ruk sakti hai.
- Rota `L` minute ka hai. Minute `1` table `1` use karta hai, minute `2` table `2`, aur aise hi. Minute `L + 1` phir table `1`. Row `i` ka character `j` `1` hai jab hop `i → j` khula hai.
- Call minute `1` se pehle server `1` par hai. **Route** visit kiye servers ki list hai.

`q` sawaalon me `n` aur `t` hain. **Theek `n` minute ke kitne alag routes server `t` par khatam hote hain?** Har jawab modulo `1000000007` print karo. `n = 0` ke liye ek route hai, jo server `1` par khatam hota hai.

Function `callRoutes(rota, queries)` likho (Python aur C me: `call_routes`) jo jawab kram me lautaye.
