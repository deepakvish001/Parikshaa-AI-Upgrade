Ek sadak me `n` tukde hain; tukda `i` chalane se battery `v[i]` se badalti hai (negative kharch, positive charge). **Har type 2 event ke liye ride ke ant me battery level batao.**

Battery `0` se `cap` ke beech rehti hai, **har ek tukde ke baad** check hota hai: `cap` se upar ka kho jaata hai, aur wo `0` se neeche nahi jaati.

`q` events kram se hote hain:

- `1 i x`: tukda `i` badalta hai; ab `v[i] = x`.
- `2 l r s`: rider `s` units se shuru karke tukde `l, l+1, …, r` isi kram me chalata hai.

Function `batteryLevels(v, cap, events)` likho (Python aur C me: `battery_levels`) jo ye levels kram se lautaye.
