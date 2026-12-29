Sabse kam tosses nikaalo jiske baad do coins mein best guess kaafi kam baar galat ho.

**`tosses_needed(p, q, s, delta)` likho.** Sab floats. Coin A chance `p` se heads dikhata hai, coin B `q` se, `p < q`. Coin chance `s` se B hai aur `1 - s` se A. Ise `n` baar (pehle se tay) uchhala jaata hai, phir koi jo `p`, `q`, `s` aur poori sequence jaanta hai, kisi bhi tareeke se coin batata hai.

$$e(n) = \text{the smallest possible chance of naming the wrong coin after } n \text{ tosses}$$

draw aur tosses par. $n = 0$ par sirf guess kar sakte ho.

**Teen cheezein return karo:**

- `n`, sabse chhota whole $n \ge 0$ jahan $e(n) \le \text{delta}$;
- `k`, `n` tosses mein heads ki sabse chhoti ginti jahan coin B zyada mumkin ho; aisa kabhi na ho to `n + 1`;
- is `n` ka error $e(n)$.

`n` ek million tak ho sakta hai: saare chhote `n` par exact jod bahut slow hai, aur bell curve approximation kaafi exact nahi.
