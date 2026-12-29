Updates ke saath, khaali dher se diary slots `l` se `r` chalane ke baad bache ghante nikaalo.

Diary me `n` slots hain, slot `i` me ek number `slot[i]`:

- `slot[i] > 0`: `slot[i]` ghante wali parchi dher ke **upar** rakhi jaati hai.
- `slot[i] < 0`: **upar se** `-slot[i]` parchiyan lekar khatam ki jaati hain. Kam hon to saari.
- `slot[i] = 0`: kuch nahi.

`q` events hain, kram se:

- `1 i x`: ab `slot[i] = x`.
- `2 l r`: **khaali dher** se shuru karke slots `l, l+1, ..., r` kram se chalao. **Bachi parchiyon ke total ghante print karo.**

Function `pendingHours(slot, events)` likho (Python aur C me: `pending_hours`) jo type 2 events ke jawab lautaye.
