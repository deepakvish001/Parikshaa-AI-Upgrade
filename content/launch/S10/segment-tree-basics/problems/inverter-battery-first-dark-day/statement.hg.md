Updates ke saath, `l` se wo pehla din nikaalo jab `c` units se shuru battery din ke ant me 0 se neeche ho.

`n` din hain. Din `i` par charge `d[i]` units badalta hai, jo negative ho sakta hai. Battery ki koi upper limit nahi.

`q` events hain, kram se:

- `1 i x`: ab `d[i] = x`.
- `2 l c`: din `l` ki subah battery me `c` units hain, aur din `l, l+1, ...` aate hain. **Wo pehla din print karo jiske ant me charge 0 se neeche ho**, ya `-1` agar din `n` tak kabhi na ho.

Theek `0` charge theek hai. Sawaal kuch nahi badalta.

Function `darkDays(change, events)` likho (Python aur C me: `dark_days`) jo type 2 events ke jawab lautaye.
