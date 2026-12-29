Updates ke saath, din `l` se `r` me `h` se upar naya record banane wale din gino, aur unke extra units jodo.

`a[i]` `n` dino me din `i` ka peak demand hai. Check din `l` se `r` tak level `h` ke saath kram se padhta hai. Din **penalty din** hai agar uska demand

- `h` se **strictly zyada** ho, aur
- is check ke har pehle din ke demand se **strictly zyada** ho (`l` se pehle wale din nahi ginte).

Uske **extra** units `a[i] - h` hain.

`q` events hain, kram se:

- `1 i x 0`: ab `a[i] = x`.
- `2 l r h`: **penalty dino ki ginti aur unke extra units ka total print karo.**

Function `recordDays(a, events)` likho (Python aur C me: `record_days`) jo har type 2 event ke liye ginti aur total lautaye.
