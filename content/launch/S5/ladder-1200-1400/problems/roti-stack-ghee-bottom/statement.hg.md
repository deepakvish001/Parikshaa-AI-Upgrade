Ek plate par rotiyon ka stack hai. Nayi roti **upar** rakhi jaati hai, aur roti sirf **upar se** li jaati hai. Har roti par kuch gram ghee hai. `q` commands process karo:

- `1 x c`: upar ek ke baad ek `c` rotiyan rakho, har ek par `x` gram ghee.
- `2`: **sabse upar** wali roti lo. **Uska ghee print karo**, ya plate khaali ho to `-1`.
- `3 k v`: **neeche ki `k` rotiyon** (yaani wo `k` jo plate par sabse der se hain) me har ek par `v` gram ghee daalo. `k` se kam rotiyan hon to har roti ko `v`. Khaali plate ko kuch nahi.

`RotiPlate` class likho jisme `push(x, c)`, `pour(k, v)` aur `serve()` methods hon (C me: `plate_push`, `plate_pour`, `plate_serve` functions).

Plate par lakhon-lakh rotiyan ho sakti hain, isliye ek ek par ghee daalna bahut slow hai. Ek roti ka ghee `2^31` paar kar sakta hai: 64-bit integers use karo.
