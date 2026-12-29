A telescope has `n` places where a sunspot can appear; place `i` is at position `p[i]`. Several places may share a position.

One snapshot shows any stretch `[s, s + L]` of positions, both ends included. On a day, any set of places has a spot (maybe none, maybe all), and the **fewest** snapshots showing every spot are taken. If that number is `K`, the day's printing cost is `K * K`.

**Add up the printing cost over all `2^n` possible sets**, and return it modulo `998244353`.
