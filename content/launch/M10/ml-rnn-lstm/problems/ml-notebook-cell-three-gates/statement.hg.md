Meera ne lambe lecture notes samajhne ke liye apni notebook mein teen gates wali ek recurrent cell likhi. Program chalta hai, koi shape galat nahi hai aur koi warning nahi aati. Par hidden state ke kuch numbers **1 se bade** nikalte hain, aur wahi weights wale ek bharosemand run se kuch bhi nahi milta, ek word ke baad bhi nahi. **Dhundho ki `read_notes` mein kya galat hai aur use theek karo.** Do jagah gadbad hai.

Cell ko ye karna chahiye. Word $x_t$ aur purani hidden state $h_{t-1}$, dono rows, ke liye pehle `4 * k` numbers ki ek lambi row banao:

$$a_t = x_t W + h_{t-1} U + b$$

Ise `k` numbers ke chaar hisson mein kaato, is kram mein: $a^f$ forget gate ke liye, $a^i$ input gate ke liye, $a^g$ naye content ke liye, $a^o$ output gate ke liye. Phir purani cell state $c_{t-1}$ ke saath:

$$c_t = \sigma(a^f) \odot c_{t-1} + \sigma(a^i) \odot \tanh(a^g)$$

$$h_t = \sigma(a^o) \odot \tanh(c_t)$$

Yahan $\sigma(a) = 1 / (1 + e^{-a})$ hai aur $\odot$ jagah dar jagah guna karta hai.

**Function hai `read_notes(X, h0, c0, W, U, b)`.** `X` hai `(n, T, d)`: note, time, number. `h0` aur `c0` hain `(n, k)`, `W` hai `(d, 4k)`, `U` hai `(k, 4k)` aur `b` hai `(4k,)`. Ye aakhri hidden states $h_T$ aur aakhri cell states $c_T$ return karta hai, dono `(n, k)`. Ise apne inputs nahi badalne chahiye. Helper `sigmoid` sahi hai.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
