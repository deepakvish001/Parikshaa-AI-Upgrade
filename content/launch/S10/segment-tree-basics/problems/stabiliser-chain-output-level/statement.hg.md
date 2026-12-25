Ek feeder line me `n` boxes ek row me hain. Box `i` ki do settings hain: ek shift `a[i]` aur ek floor `b[i]`. Level `v` ka signal box me aakar pehle `v + a[i]` banta hai. Agar ye `b[i]` se neeche ho, to box use `b[i]` tak utha deta hai. Yaani bahar aane wala level `max(v + a[i], b[i])` hai.

Tumhe `q` events kram se milte hain:

- `1 i x y`: box `i` ka shift `x` aur floor `y` ho jaata hai.
- `2 l r v`: level `v` ka signal box `l` me ghusta hai aur boxes `l, l+1, ..., r` se isi order me guzarta hai. **Box `r` se bahar aane wala level print karo.**

Sawaal se koi box nahi badalta. Function `outputLevels(shift, floor, events)` likho (Python aur C me: `output_levels`; code me floors ka naam `base` hai) jo type 2 events ke answers lautaye.
