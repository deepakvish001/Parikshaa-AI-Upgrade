Ek delivery scooter `n` tukdon wali seedhi sadak par chalta hai. Tukda `i` chalane se battery `v[i]` se badalti hai: chadhai par negative value kharch hoti hai, dhalaan par positive value wapas charge hoti hai.

Battery `0` se `cap` units ke beech rehti hai, aur ye **har ek tukde ke baad** dekha jaata hai. Agar wo `cap` se upar jaane lage, to extra kho jaata hai aur wo `cap` par rehti hai. Agar `0` se neeche jaane lage, to rider scooter ko dhakka deta hai aur wo `0` par rehti hai.

Ek ke baad ek `q` cheezein hoti hain:

- `1 i x`: road work tukda `i` badal deta hai, ab `v[i] = x`.
- `2 l r s`: ek rider `s` units se shuru karke tukde `l, l+1, …, r` isi kram me chalata hai.

**Har type 2 event ke liye ride ke ant me battery level batao.**

Function `batteryLevels(v, cap, events)` likho (Python aur C me: `battery_levels`) jo ye levels kram se lautaye.
