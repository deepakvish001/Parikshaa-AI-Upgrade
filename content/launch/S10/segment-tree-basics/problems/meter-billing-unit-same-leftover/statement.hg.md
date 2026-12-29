Updates ke saath, wo sabse bada `u` nikaalo jiske liye `l` se `r` ki saari readings same remainder chhodein.

`r[1..n]` ek gali ke meters ki readings hain. Meters ka group `u` ke liye **neat** hai agar har reading `u` se divide karne par **same remainder** de.

`q` events hain, kram se:

- `1 i x`: meter `i` ki reading `x` ho jaati hai.
- `2 l r`: **wo sabse bada `u` print karo jiske liye meters `l` se `r` neat hain.** Koi sabse bada na ho, kyunki har `u` chalta hai, to `0` print karo.

Function `billingUnits(reading, events)` likho (Python aur C me: `billing_units`) jo type 2 events ke jawab lautaye.
