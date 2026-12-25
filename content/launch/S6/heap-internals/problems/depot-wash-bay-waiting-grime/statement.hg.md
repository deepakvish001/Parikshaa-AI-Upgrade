Ek bus depot me ek hi wash bay hai. Tumhe `q` events time ke kram me milte hain. Event `i` minute `t[i]` par hota hai.

- Agar `g[i] > 0` hai, to `g[i]` unit gandagi wali ek bus aati hai. Buses aane ke kram me `1, 2, 3, ...` numbered hoti hain.
- Agar `g[i] = 0` hai, to bay khaali hai aur ek wait karti bus leta hai.

Wait karti bus ka **score** uski gandagi **plus jitne minute usne wait kiya** hai. Bay us waqt sabse bade score wali bus leta hai. Barabari me chhote number wali bus leta hai.

**Har khaali bay event ke liye li gayi bus ka number batao, ya `0` agar koi bus wait nahi kar rahi.**

Function `washOrder(t, g)` likho (Python aur C me: `wash_order`) jo ye numbers kram se lautaye.
