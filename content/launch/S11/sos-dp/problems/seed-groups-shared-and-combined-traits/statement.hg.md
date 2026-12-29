`n` packets aur `m` nutrients hain, `0` se `m - 1` tak; `a[i]` ka bit `j` tab `1` hai jab packet `i` me nutrient `j` hai. **Group** packets ka koi bhi **non-empty** set hai. `q` orders me har ek `x` aur `y` deta hai. **Har order ke liye match karne wale groups ko modulo 1000000007 me gino.**

Group match karta hai jab:

- jo nutrients group ke **har** packet me hain wo theek `x` ke bits hain, aur
- jo nutrients **kam se kam ek** packet me hain wo theek `y` ke bits hain.

Barabar packets bhi alag packets hain.

Function `exactGroups(m, a, orders)` likho (Python aur C me: `exact_groups`) jo orders ke kram me ginti lautaye.
