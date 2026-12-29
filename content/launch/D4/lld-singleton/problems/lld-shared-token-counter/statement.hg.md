**`TokenCounter` aur `Desk` classes likho**, taaki clinic ke saare desk ek hi common ginti se token dein.

`TokenCounter` ka theek ek object hota hai.

- `TokenCounter.getInstance()` static method hai aur hamesha wahi ek object return karta hai.
- `nextToken()` agla number return karta hai: `1`, phir `2`, phir `3` aur aage. Koi number do baar nahi diya jaata.
- `given()` batata hai kul kitne token diye gaye, shuru mein `0`.

`Desk(name)` aam class hai: clinic mein kai desk hain.

- `callNext()` common counter se agla token leta hai aur desk ka naam, ek `-` aur number return karta hai, jaise `eye-7`.
- `lastToken()` wo number return karta hai jo **is desk object** ne aakhri baar liya, ya `0` agar isne koi nahi liya.

Desk usi naam se dobara khul sakta hai. Wo naya `Desk` object hai: uska `lastToken()` `0` hai, par common ginti aage chalti rehti hai.

Tumhari classes ke aas paas ke program ka apna ek kiosk hai. Wo bina desk ke seedha `TokenCounter.getInstance()` se token leta hai. Ye numbers bhi usi ginti ke hain.

Python mein methods `get_instance`, `next_token`, `call_next` aur `last_token` hain.
