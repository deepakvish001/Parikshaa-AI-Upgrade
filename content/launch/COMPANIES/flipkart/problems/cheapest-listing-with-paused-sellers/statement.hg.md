Ek online store par `q` commands chalao; har listing ka ek seller aur ek price hai. **Har `BUY` ke liye listing number aur uska price batao, ya `-1` agar kuch khareeda nahi ja sakta.**

- `ADD s p`: seller `s` price `p` ki listing jodta hai. Listings ko jodne ke kram me `1, 2, 3, ...` number milta hai.
- `PRICE x p`: listing `x` ka price `p` ho jaata hai. Agar `x` bik chuki hai, to kuch nahi hota.
- `PAUSE s`: seller `s` pause ho jaata hai. Uski listings rehti hain, par unhe koi khareed nahi sakta.
- `RESUME s`: seller `s` phir khula hai, apni saari bina biki listings ke saath.
- `BUY`: **abhi jo sabse sasti listing khareedi ja sakti hai, use bech do.** Barabar price me sabse chhota listing number lo. Wo hamesha ke liye chali jaati hai.

Pause seller par `PAUSE` aur khule seller par `RESUME` se kuch nahi badalta. Shuru me har seller khula hai. Pause wala seller bhi listings jod sakta hai aur price badal sakta hai.

Function `runStore(q, kind, a, b)` likho (Python aur C me: `run_store`) jo har `BUY` ka ek jawab lautaye.
