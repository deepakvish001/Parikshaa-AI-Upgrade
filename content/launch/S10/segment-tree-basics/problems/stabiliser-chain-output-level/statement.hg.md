Updates ke saath, signal ke boxes `l` se `r` paar karne ke baad nikalne wala level batao.

`n` boxes ek line me hain. Box `i` ka shift `a[i]` aur floor `b[i]` hai. Andar aaya level `v` pehle `v + a[i]` banta hai, aur `b[i]` se kam ho to `b[i]` tak utha diya jaata hai. Yaani output `max(v + a[i], b[i])`.

`q` events hain, kram se:

- `1 i x y`: box `i` ko shift `x` aur floor `y` milta hai.
- `2 l r v`: level `v` ka signal boxes `l, l+1, ..., r` se isi kram me guzarta hai. **Box `r` se nikalne wala level print karo.**

Sawaal koi box nahi badalta. Function `outputLevels(shift, floor, events)` likho (Python aur C me: `output_levels`; code me floors ka naam `base` hai) jo type 2 events ke jawab lautaye.
