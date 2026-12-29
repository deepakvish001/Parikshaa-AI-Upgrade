Updates ke saath, `l..r` ke andar dino ke wo blocks gino jinka total use `m` ka multiple ho.

`a[i]` din `i` ka use hai. **Stretch** lagaatar dino `s, s+1, ..., e` ka block hai. Wo **exact** hai agar uska total `m` ka multiple ho; `0` total bhi exact hai.

`q` events hain, kram se:

- `1 i x`: ab `a[i] = x`.
- `2 l r`: **print karo ki din `l` se `r` ke andar kitne exact stretches hain** (yaani `l ≤ s ≤ e ≤ r`).

Alag start ya end wale stretches alag hain, chahe total same ho.

Function `couponStretches(m, units, events)` likho (Python aur C me: `coupon_stretches`) jo type 2 events ke jawab lautaye.
