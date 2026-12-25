Ek line me `n` ghar hain, aur har ghar ke meter me number wheels hain. Ghar `i` ki reading `r[i]` hai.

Line par ek kharab signal chalta hai. Jab wo kisi meter tak pahunchta hai, to **sabse baayan wheel jo zero nahi dikha raha, zero ho jata hai**. To `5307` ban jata hai `307`, `307` ban jata hai `7`, `7` ban jata hai `0`, aur `0`, `0` hi rehta hai. Reading `1002` ban jati hai `2`.

`q` messages hain:
- `1 l r`: signal ghar `l..r` ke har meter tak ek baar pahunchta hai.
- `2 i x`: lineman ghar `i` ka meter `x` par set karta hai.
- `3 l r`: ghar `l..r` ki readings ka sum kya hai?

**Type 3 ke har message ka jawab do.** Function `wheelTotals(n, reading, ops)` likho (Python aur C me: `wheel_totals`) jo sums kram me lautaye.
