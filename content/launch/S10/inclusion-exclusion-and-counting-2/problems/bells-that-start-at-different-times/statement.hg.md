Seconds `1, 2, ..., T` me se wo gino jin par `k` ghantiyon me se kam se kam ek bajti hai.

Ghanti `i` pehli baar second `start[i]` par bajti hai, phir har `period[i]` second baad: `start[i]`, `start[i] + period[i]`, `start[i] + 2 * period[i]`, aur aise aage. `start[i]` se pehle wo chup rehti hai.

Kitni bhi ghantiyan bajein, wo second ek hi baar ginta hai. **Ginti lautao.**

Function `ringingSeconds(T, start, period)` likho (Python aur C me: `ringing_seconds`).
