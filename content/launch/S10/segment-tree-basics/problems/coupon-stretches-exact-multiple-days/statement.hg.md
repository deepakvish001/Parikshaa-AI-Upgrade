Ek dukaan apna bijli ka use likhti hai: din `i` par `a[i]` units. Wo coupons se payment karti hai, aur har coupon theek `m` units cover karta hai. **Stretch** matlab lagataar dino ka block `s, s+1, ..., e`. Stretch **exact** hai agar uska total use poore coupons se chuk jaaye aur kuch na bache, yaani total `m` ka multiple ho. `0` total bhi exact hai.

Tumhe `q` events kram se milte hain:

- `1 i x`: meter record sudharta hai, ab `a[i] = x`.
- `2 l r`: **print karo ki din `l` se `r` ke andar kitne exact stretches hain** (yaani `l ≤ s ≤ e ≤ r`).

Alag start ya end wale stretches alag hain, chahe totals barabar hon. Function `couponStretches(m, units, events)` likho (Python aur C me: `coupon_stretches`) jo type 2 events ke answers lautaye.
