Updates ke saath, `l..r` me sabse kam lagaatar poles nikaalo jinke box milkar saare `b` kism ke parts rakhein.

`n` poles ek line me hain. Parts ki `b` kismein hain, `0` se `b - 1`. Pole `i` ka box ek number `kit[i]` hai: bit `j` 1 hai agar usme part `j` hai.

`q` events hain, kram se:

- `1 i x`: ab `kit[i] = x`.
- `2 l r`: sirf poles `l` se `r` use ho sakte hain. **Unme lagaatar poles ki sabse chhoti ginti print karo jinke box milkar saari `b` kismein rakhein.** Agar `l` se `r` ke saare poles bhi kaafi nahi, to `-1` print karo.

Function `shortestKits(b, kit, events)` likho (Python aur C me: `shortest_kits`) jo type 2 events ke jawab lautaye.
