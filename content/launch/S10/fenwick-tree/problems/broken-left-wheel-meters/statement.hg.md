Ghar ke meter readings rakho jabki signals unke aage ke digits mitate hain.

`n` gharon ki readings `r[i]` hain. Signal **zero nahi dikhane wale sabse left wheel** ko zero kar deta hai: `5307` banta hai `307`, `307` banta hai `7`, `7` banta hai `0`, `0` `0` hi rehta hai, aur `1002` banta hai `2`.

`q` messages hain:

- `1 l r`: signal gharon `l..r` ke har meter tak ek baar pahunchta hai.
- `2 i x`: ghar `i` ka meter `x` set hota hai.
- `3 l r`: gharon `l..r` ki readings ka sum kya hai?

**Har type 3 message ka jawab do.** Function `wheelTotals(n, reading, ops)` likho (Python aur C me: `wheel_totals`) jo sums kram me lautaye.
