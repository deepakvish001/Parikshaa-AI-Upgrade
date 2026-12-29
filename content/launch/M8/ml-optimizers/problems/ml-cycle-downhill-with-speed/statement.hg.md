Momentum wala gradient descent chalao aur poora raasta return karo.

Loss ek katora hai jiska sabse neecha point 0 par hai. Coordinate $i$ ki dhalaan $k_i$ hai, to $w$ par uska gradient hai

$$g_i = k_i \cdot w_i$$

Velocity $v$, har coordinate ka ek number, 0 se shuru hoti hai. Har step, is order mein, karta hai:

$$v_i = \text{keep} \cdot v_i + g_i$$

$$w_i = w_i - \text{lr} \cdot v_i$$

Gradient step se **pehle** liya jaata hai, doosri line **nayi** velocity use karti hai, aur gradient poora judta hai ($1 - \text{keep}$ se multiply nahi).

**`ride_down(start, steep, lr, keep, steps)` likho.** `start` aur `steep` `d` lambai ke 1-D arrays hain. `(steps + 1, d)` shape ka float array return karo: row 0 `start` hai, row `j` `j` steps ke baad ke weights.

`start` mein whole numbers (integer dtype) ho sakte hain; raasta tab bhi exact hona chahiye. Inputs ko mat badalna: badle to program `input changed` print karta hai.
