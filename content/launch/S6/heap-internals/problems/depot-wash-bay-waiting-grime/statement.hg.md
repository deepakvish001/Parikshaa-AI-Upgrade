**Har khaali bay event ke liye li gayi bus ka number batao, ya `0` agar koi bus wait nahi kar rahi.**

- Ek wash bay hai aur `q` events time ke order me. Event `i` minute `t[i]` par hota hai.
- `g[i] > 0` ho to `g[i]` unit gandagi wali bus aati hai. Buses aane ke order me `1, 2, 3, ...` numbered hoti hain.
- `g[i] = 0` ho to bay khaali hai aur ek wait karti bus leta hai.
- Wait karti bus ka **score** uski gandagi **plus jitne minute usne wait kiya** hai.
- Bay us waqt sabse bade score wali bus leta hai. Barabari me chhota bus number.

`washOrder(t, g)` likho (Python aur C me: `wash_order`) jo ye numbers order se lautaye.
