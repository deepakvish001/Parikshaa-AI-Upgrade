Updates ke saath, din `l` se `r` ke andar ek block ka sabse bada sum nikaalo jab ek din kaata ja sake.

`v[i]` din `i` ka record hai: beche units minus kharide units, to negative ho sakta hai.

`l..r` ke andar **lagaatar dino ka ek stretch** chuno. Usme se **zyada se zyada ek din** kaat bhi sakte ho. Kam se kam ek din bachna chahiye. Score bache dino ka sum hai.

`q` events hain, kram se:

- `1 i x`: ab `v[i] = x`.
- `2 l r`: **din `l` se `r` ke liye sabse bada possible score print karo.**

Function `bestStretch(v, events)` likho (Python aur C me: `best_stretch`) jo type 2 events ke jawab lautaye.
