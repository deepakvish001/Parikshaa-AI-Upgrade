Array par ek baar chalo aur 2 numbers rakho:

- `cur`: us block ka best jod jo abhi wale index par khatam hota hai.
- `best`: ab tak dekha gaya best jod, saare ends me.

Har naye element `x` par sirf 2 choices hain:

1. **Jodo (extend):** `x` ko us block me jodo jo theek pehle khatam hota hai. Naya jod `cur + x` hai.
2. **Naya shuru karo (start fresh):** `x` se naya block shuru karo. Naya jod `x` hai.

Jo bada ho wo lo. `cur + x` kab `x` se chhota hota hai? Sirf tab jab `cur` negative ho. To niyam chhota hai: **agar purani run negative hai, use chhodo aur naya shuru karo; warna jodo.** Uske baad `best = max(best, cur)`.

Meena ko phir socho. Jis run ka total loss hai wo ek karz jaisa hai. Karz ko kal me le jaana kal ke total ki kabhi madad nahi karta. Jis run ka total profit hai wo bachat jaisa hai. Wo hamesha madad karta hai, chahe kal loss ho.

```text
best = -infinity
for i = 0 to n-1:
    if i == 0 or cur < 0: cur = a[i]          # start fresh
    else:                 cur = cur + a[i]    # extend
    best = max(best, cur)
```

**Ye sahi kyun hai?** Har block kisi index par khatam hota hai. To best block wahi hai jo kisi `i` par khatam hone wala best block ho. Kadane har `i` ke liye cur(i) nikaalta hai, to wo best block se uske end par milta hai. Aur har kadam par cur(i) sahi hai. `i` par khatam hone wala block ya akela `a[i]` hai, ya ek lamba block. Lamba block `i - 1` par khatam hone wala block plus `a[i]` hai. Unme best cur(i-1) use karta hai, jo pehle se sahi hai. To cur(0) = `a[0]` se induction se har cur(i) sahi hai.

Kadane ek chhota sa dynamic programming hai. Har index ki 1 state hai, aur har state ko sirf pichhli state chahiye. Isliye ye O(n) time aur O(1) extra memory me chalta hai.
