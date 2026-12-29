Updates ke saath, jab ek transformer sirf poles `l` se `r` ko feed kare, tab sabse kam total taar nikaalo.

Seedhi sadak par `n` poles hain. Pole `i` shuru se `x[i]` metre par hai, paas se door ke kram me diye gaye, aur `w[i]` gharon ko supply deta hai, jo `0` ho sakta hai.

Har ghar ko transformer se apne pole tak **apni taar** chahiye, to position `p` par transformer pole `i` ke liye `w[i] · |x[i] - p|` metre leta hai.

`q` events hain, kram se:
- `1 i v`: pole `i` ab `v` gharon ko supply deta hai.
- `2 l r`: ek transformer sirf poles `l` se `r` ko feed karta hai, aur sadak par kahin bhi rakh sakte ho. **Taar ki sabse kam total length print karo.**

Sawaal kuch nahi badalta. In poles me koi ghar na ho to jawab `0`.

Function `wireNeeded(x, w, events)` likho (Python aur C me: `wire_needed`) jo type 2 events ke jawab kram se lautaye.
