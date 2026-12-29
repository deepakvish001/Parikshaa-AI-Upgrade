**Meena ki wo pehli chaalein gino jinke baad Meena ki jeet pakki hai.** Kuch bhi chalne par Farid jeetta ho to jawab `0` hai.

- Floors `0` se `n - 1` tak hain. Floor `i` par `a[i]` wheelchairs hain.
- Meena pehli chaal chalti hai, aur Meena aur Farid baari-baari khelte hain.
- Ek chaal me floor `i`, jahan `i ≥ k` aur kam se kam ek wheelchair ho, se `t` wheelchairs, `1 ≤ t ≤ a[i]`, floor `i - k` par bheji jaati hain.
- Floors `0` se `k - 1` ki wheelchairs phir nahi chalti. Jiske paas chaal na ho wo haarta hai.
- Dono sabse achha khelte hain. Do chaalein alag hain agar floor `i` ya ginti `t` alag hai.

Function `winningMoves(n, k, a)` likho (Python aur C me: `winning_moves`).
