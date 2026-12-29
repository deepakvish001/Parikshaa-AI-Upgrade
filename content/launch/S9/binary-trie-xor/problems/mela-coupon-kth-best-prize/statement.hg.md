**Har visitor `(x, k)` ka inaam batao: saare coupons par `x XOR c_i` ki `k`-th sabse badi value.**

- `n` coupons hain. Coupon `i` par number `c_i` hai, aur kai coupons par same number ho sakta hai.
- Lucky number `x` ko coupon `i` se `x XOR c_i` rupaye milte hain.
- **Har coupon** ka inaam bade se chhote kram me likha jaata hai, aur visitor ko position `k` wala milta hai. Barabar inaam alag alag positions lete hain.
- Koi coupon nikala nahi jaata: har visitor ko poora dibba milta hai.

Function `kthPrizes(coupons, visitors)` likho (Python aur C me: `kth_prizes`), jahan har visitor ek pair `(x, k)` hai.
