Ek online bazaar me listings hain. Har listing ek item hai jiska ek seller aur ek price hai. Sellers price badal sakte hain, aur koi seller kuch der ke liye dukaan band kar sakta hai. System `q` commands chalata hai:

- `ADD s p`: seller `s` price `p` ki nayi listing jodta hai. Listings ko jodne ke kram me `1, 2, 3, ...` number milta hai.
- `PRICE x p`: listing `x` ka price `p` ho jaata hai. Agar listing `x` bik chuki hai, to kuch nahi hota.
- `PAUSE s`: seller `s` pause ho jaata hai. Uski listings rehti hain, par unhe koi khareed nahi sakta.
- `RESUME s`: seller `s` phir khula hai, aur uski saari bina biki listings phir khareedi ja sakti hain.
- `BUY`: **abhi jo sabse sasti listing khareedi ja sakti hai, use bech do.** Barabar price me sabse chhota listing number lo. Wo listing hamesha ke liye chali jaati hai.

Pause kiye seller par `PAUSE` aur khule seller par `RESUME` se kuch nahi badalta. Shuru me har seller khula hai. Pause wala seller bhi listings jod sakta hai aur price badal sakta hai.

**Har `BUY` ke liye listing number aur uska price batao, ya `-1` agar kuch khareeda nahi ja sakta.**

Function `runStore(q, kind, a, b)` likho (Python aur C me: `run_store`) jo har `BUY` ka ek jawab lautaye.
