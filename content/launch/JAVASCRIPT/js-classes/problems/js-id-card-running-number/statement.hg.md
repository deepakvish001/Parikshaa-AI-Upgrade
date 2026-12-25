School office ID cards chhapta hai. Card number `501` se shuru hote hain aur **ek number dobara kabhi use nahi hota**, card cancel hone ke baad bhi.

**Class `IdCard` likho.**

- `new IdCard(name)` fields `name` aur `id` (agla khaali number) set karta hai.
- `cancel()` is card ko cancel karta hai aur `true` return karta hai. Pehle se cancel hai to `false`.
- `IdCard.made` static field ya getter hai: ab tak kitne cards bane.
- `IdCard.active` static field ya getter hai: kitne cards cancel nahi hue.
- `IdCard.find(id)` static method hai: us number ka card return karta hai agar wo hai aur cancel nahi, warna `null`.

Class ke aas paas ka program likha hua hai.
