Ek post office `n` postmen ko ek saath bhejta hai, har ek ke paas ek bag. Koi bhi delivery fail ho to postmaster **jo bhi abhi bahar hai** sabko wapas bulata hai. Postman ki delivery kisi bhi tarah khatam ho, wapas bulane par bhi, wo apna bag lautata hai.

**`async def run_round(n, deliver)` likho.** `deliver(i)` postman `i` (`0` se `n − 1`) ka coroutine hai. Wo ek number (receipt) return karta hai ya `Undelivered` raise karta hai, jiski field `code` ek number hai. Saari deliveries ek saath shuru karo. `n` pairs ki list return karo, jisme pair `i` hai:

- `("ok", receipt)` agar postman `i` ne kaam khatam kiya,
- `("error", code)` agar uski delivery ne `Undelivered` raise kiya,
- `("stopped", 0)` agar tumne use cancel kiya.

Jaise hi pehli delivery fail ho, jo abhi chal rahi hain sabko cancel karo. **Return karte waqt koi postman bahar nahi hona chahiye.** Kisi do deliveries ka time barabar nahi, isliye pehli fail hone wali ek hi hoti hai.

Program tumhari list print karta hai aur phir wo bags jo return ke pal bahar the.
