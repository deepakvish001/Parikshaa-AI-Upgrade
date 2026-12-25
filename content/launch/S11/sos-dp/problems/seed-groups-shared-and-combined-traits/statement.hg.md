Ek soil lab ke paas fertiliser ke `n` packets hain. `m` nutrients hain, `0` se `m - 1` tak. Packet `i` ek number `a[i]` hai: bit `j` tab `1` hai jab usme nutrient `j` hai. Barabar packets bhi alag packets hain.

Lab **groups** test karta hai: packets ka koi bhi **non-empty** set. `q` orders me har ek do numbers `x` aur `y` deta hai. Group order se match karta hai jab:

- jo nutrients group ke **har** packet me hain wo theek `x` ke bits hain, aur
- jo nutrients **kam se kam ek** packet me hain wo theek `y` ke bits hain.

**Har order ke liye match karne wale groups ko modulo 1000000007 me gino.**

Function `exactGroups(m, a, orders)` likho (Python aur C me: `exact_groups`) jo orders ke kram me ginti lautaye.
