Song lines par GRU chalao aur har line ke aakhri states aur average update gate batao. **Gate** 0 se 1 tak ke numbers ki row hai jo tay karti hai ki purani memory kitni use ho aur kitni mita kar likhi jaaye.

Shabd $x_t$ aur purane state $h_{t-1}$ ke liye, dono rows, ek step hai:

$$z_t = \sigma(x_t W_z + h_{t-1} U_z + b_z), \quad r_t = \sigma(x_t W_r + h_{t-1} U_r + b_r)$$

$$c_t = \tanh(x_t W_c + (r_t \odot h_{t-1}) U_c + b_c)$$

$$h_t = (1 - z_t) \odot h_{t-1} + z_t \odot c_t$$

$z_t$ update gate hai, $r_t$ reset gate, $c_t$ candidate, $\odot$ jagah jagah guna karta hai aur $\sigma(a) = 1 / (1 + e^{-a})$. Kitaabein alag alag likhti hain, isliye hamare do faisle dhyan me rakho: update gate **1 ho to candidate liya jaata hai** aur 0 ho to purana state rehta hai; reset gate purane state par $U_c$ wale product se **pehle** lagta hai.

**`song_memory(X, h0, W, U, b)` likho.** `X` `(n, T, d)` hai: line, time, number. `h0` `(n, k)` hai. Weights ke teeno sets pehle axis par update, reset, candidate ke order me stacked hain: `W` `(3, d, k)`, `U` `(3, k, k)`, `b` `(3, k)`. **Do arrays return karo:** aakhri states $h_T$, shape `(n, k)`, aur har line ke liye uske saare `T * k` update gate values ka mean, shape `(n,)`.

`X` ke numbers 1000 tak ho sakte hain, aur koi answer `nan` nahi hona chahiye. Inputs ko mat badalna. Function ke aas paas ka program cases padhta hai aur result print karta hai.
