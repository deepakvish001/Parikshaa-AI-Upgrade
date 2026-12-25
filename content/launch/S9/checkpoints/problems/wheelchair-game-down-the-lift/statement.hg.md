Ek hospital me floors `0` se `n - 1` tak hain. Floor `i` par `a[i]` khaali wheelchairs hain. Do ward helpers, Meena aur Farid, inse ek game khelte hain. Meena pehli chaal chalti hai aur dono baari-baari khelte hain.

Lift theek `k` floors neeche jaati hai. Ek chaal me helper koi floor `i` chunta hai jahan `i ≥ k` hai aur kam se kam ek wheelchair hai, aur unme se `t` wheelchairs, `1 ≤ t ≤ a[i]`, floor `i - k` par bhejta hai. Floors `0` se `k - 1` ki wheelchairs phir kabhi nahi chalti. Jiski baari par koi chaal na ho, wo haar jaata hai.

Dono sabse achha khelte hain. **Meena ki wo pehli chaalein gino jinke baad uski jeet pakki hai.** Do chaalein alag hain agar floor `i` alag hai ya ginti `t` alag hai. Agar wo kuch bhi kare Farid jeetta hai, to jawab `0` hai.

Function `winningMoves(n, k, a)` likho (Python aur C me: `winning_moves`).
