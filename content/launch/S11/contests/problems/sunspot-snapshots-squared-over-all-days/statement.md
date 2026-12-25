The astronomy camp points its solar telescope at the Sun's equator. There are `n` places where a sunspot can appear; place `i` is at position `p[i]`. Several places may have the same position.

One snapshot can show any stretch `[s, s + L]` of positions, both ends included. On a given day, any set of the places has a spot (maybe none, maybe all). The club then takes the **fewest** snapshots that show every spot of that day. If that number is `K`, the printing cost of the day is `K * K`.

**Add up the printing cost over all `2^n` possible sets**, and return it modulo `998244353`.
