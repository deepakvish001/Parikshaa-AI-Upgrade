Ek dukaan me festival ka box hai jisme `n` coupons hain, aur unme `g` **gift** coupons hain. Customer `k` baar draw karta hai, ek baar me ek coupon, aur har baar box ka har coupon barabar likely hai. Dukaandaar do niyam soch raha hai:

- **Wapas daalo:** nikla hua coupon agle draw se pehle box me wapas daal diya jaata hai.
- **Rakh lo:** nikla hua coupon customer ke paas rehta hai, to box chhota ho jaata hai.

**Har sawaal `n g k j` ke liye, `k` draws me theek `j` gift coupons nikalne ki probability batao, wapas daalne wale niyam me bhi aur rakh lene wale me bhi.** Wapas daala gaya coupon dobara nikal (aur gina) ja sakta hai.

Har probability modulo `M = 998244353` print karo: fraction `p/q` ko `p · q⁻¹ mod M` likho, jahan `q⁻¹` wo number hai jisse `q · q⁻¹ mod M = 1`. Yahan `n < M` hai, to ye hamesha hota hai.

Function `couponChances(queries)` likho (Python aur C me: `coupon_chances`) jo har sawaal ke dono values lautaye.
