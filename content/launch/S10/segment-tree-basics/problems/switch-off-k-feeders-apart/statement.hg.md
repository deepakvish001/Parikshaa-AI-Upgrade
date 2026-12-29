Updates ke saath, `l..r` me theek `k` feeders band karke (koi do padosi nahi) sabse zyada bachne wala load nikaalo.

`n` feeders ek line me hain, feeder `i` load `a[i]` leta hai. **Do padosi feeders kabhi saath band nahi hone chahiye.**

`q` events hain, kram se:
- `1 i x 0`: feeder `i` ka load `x` ho jaata hai.
- `2 l r k`: sirf feeders `l` se `r` band ho sakte hain, aur unme se **theek `k`** hone chahiye. **Sabse zyada bachne wala total load print karo**, ya `-1` agar bina do padosiyon ke `k` chune na ja sakein.

Sawaal aage ke events ke liye kuch band nahi karta. Sirf `l` se `r` ke feeders ginte hain, to feeder `l - 1` ya `r + 1` kabhi kisi chunav ko nahi rokta.

Function `bestRelief(load, events)` likho (Python aur C me: `best_relief`) jo type 2 events ke jawab kram se lautaye.
