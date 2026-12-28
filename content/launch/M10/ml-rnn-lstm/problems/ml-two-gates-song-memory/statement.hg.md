Ek radio station gaane ki lines ko mood ke hisaab se chhaantna chahta hai. Ek word mood bana sakta hai, aur uske baad ke das chhote words use mita na dein. Isliye cell ko do **gates** milte hain: 0 se 1 tak ke numbers ki rows, jo tay karti hain ki purani memory kitni use hogi aur kitni ke upar naya likha jaayega.

Word $x_t$ aur purani state $h_{t-1}$, dono rows, ke liye ek step ye hai:

$$z_t = \sigma(x_t W_z + h_{t-1} U_z + b_z), \quad r_t = \sigma(x_t W_r + h_{t-1} U_r + b_r)$$

$$c_t = \tanh(x_t W_c + (r_t \odot h_{t-1}) U_c + b_c)$$

$$h_t = (1 - z_t) \odot h_{t-1} + z_t \odot c_t$$

$z_t$ update gate hai, $r_t$ reset gate, $c_t$ candidate, $\odot$ jagah dar jagah guna karta hai aur $\sigma(a) = 1 / (1 + e^{-a})$. Kitaabein alag alag likhti hain, isliye hamare do faisle dhyan se dekho: update gate **1 ho to candidate leta hai** aur 0 ho to purani state rakhta hai; reset gate purani state par $U_c$ ke product se **pehle** lagta hai.

**`song_memory(X, h0, W, U, b)` likho.** `X` hai `(n, T, d)`: line, time, number. `h0` hai `(n, k)`. Weights ke teen set pehle axis par update, reset, candidate ke kram mein rakhe hain: `W` hai `(3, d, k)`, `U` hai `(3, k, k)`, `b` hai `(3, k)`. Do arrays return karo: aakhri states $h_T$, shape `(n, k)`, aur har line ke liye uski saari `T * k` update gate values ka mean, shape `(n,)`. `X` ke numbers 1000 tak bade ho sakte hain, aur koi jawab `nan` nahi hona chahiye. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
