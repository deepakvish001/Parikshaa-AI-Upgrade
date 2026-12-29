Tumhe roz ke daam `a[1], a[2], ..., a[n]` diye hain. Din `k` **settle day** hai agar aise din `i < j < k` hon jinme

**`a[i] < a[k] < a[j]`**

Yaani daam ek low (din `i`) se peak (din `j`) tak chadha, phir din `k` par utra par low jitna neeche nahi. Dono sign strict hain: low ya peak ke **barabar** daam nahi ginta.

Jaise daam `3 6 2 5 4` me din 4 settle day hai: `3 < 5 < 6`. Din 3 nahi: `2` pehle ke har daam se neeche hai.

**Har price list ke liye pehla settle day print karo (din 1 se), ya koi na ho to `-1`.**

`firstSettleDay(a)` function likho (Python aur C me: `first_settle_day`). **Possible peaks ka stack** use karo: har din ke liye har pichhle din ko peak maan kar try karna `10^5` dino par bahut slow hai.
