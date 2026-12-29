**Diye gaye `K` ke liye `M`-va sabse chhota lucky token `x` batao. Agar `M`-va lucky token hai hi nahi, to jawab `-1` hai.**

- Tokens ke number `x = 1, 2, 3, ...` hain. Token us window par serve hota hai jiska number `x` ke **digits ka sum** hai.
- Tokens ko dobara number diya jaata hai: token `x` ban jaata hai `x + K`.
- Token **lucky** hai agar uski window nahi badalti, yaani `x + K` ka digit sum `x` ke digit sum ke barabar hai.
- Jab `M`-va lucky token hota hai, to `10^17` se chhota hota hai.
- `t` alag-alag sawaal hain.

Function `mthToken(k, m)` likho (Python aur C me: `mth_token`).
