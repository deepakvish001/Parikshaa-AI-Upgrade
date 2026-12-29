**`Voucher` class likho**, ek gift voucher jo ek hi baar paise deta hai aur apna secret code kisi ko nahi batata.

`Voucher(code, worth)` ek taaza voucher banata hai. `code` secret hai, `worth` utne rupaye hain jo wo deta hai, kam se kam `1`.

- `redeem(attempt)` code `attempt` se voucher chalane ki koshish karta hai aur diye gaye rupaye lautata hai.
  - Taaza voucher aur sahi code: `worth` lautata hai, aur voucher ab se `used` hai.
  - Taaza voucher aur galat code: `0` lautata hai. **Kul milakar teesra galat code** voucher ko `blocked` kar deta hai.
  - Jo voucher `used` ya `blocked` hai, wo kisi bhi code par `0` lautata hai aur waisa hi rehta hai. Aisi koshishein nahi gini jaati.
- `state()` `fresh`, `used` ya `blocked` lautata hai.
- `label()` dukaan ki screen ka text deta hai: code, jisme aakhri do ko chhodkar har akshar ki jagah `*` ho. Code `mango42` se `*****42` banta hai.
- `sameCode(other)` doosra `Voucher` leta hai aur `true` deta hai jab dono ka code bilkul ek ho. Unki state se fark nahi padta.

**Aisa koi method na ho jo code bahar de.** Jise uske baare mein kuch jaanna ho, wo voucher se pooche.

Program ek saath kai vouchers rakhta hai, aur har ek apni galat koshishein khud ginta hai.

Python mein `sameCode` ka naam `same_code` hai.
