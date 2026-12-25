Ek electricity board ek gali ke meters ki readings `r[1..n]` rakhta hai. Wo `u` units ke blocks me bill banana chahta hai. Meters ka group `u` ke liye **neat** hai agar group ki har reading ko `u` se divide karne par **same remainder** bachta hai.

Tumhe `q` events kram se milte hain:

- `1 i x`: meter `i` ki reading `x` ho jaati hai.
- `2 l r`: **sabse bada `u` print karo jiske liye meters `l` se `r` neat hain.** Agar koi sabse bada nahi hai, kyunki har `u` chalta hai, to `0` print karo.

Function `billingUnits(reading, events)` likho (Python aur C me: `billing_units`) jo type 2 events ke answers lautaye.
