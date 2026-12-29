**`read_notes` me galti dhoondo aur theek karo.** Ye teen gates wali recurrent cell hai. Ye bina shape error aur bina warning ke chalti hai, par hidden state ke kuch numbers **1 se bade** aate hain, aur usi weights ke bharosemand run se kuch bhi nahi milta, ek shabd ke baad bhi nahi. Do jagah kharab hain.

Cell ko ye karna hai. Shabd $x_t$ aur purane hidden state $h_{t-1}$ ke liye, dono rows, pehle `4 * k` numbers ki ek lambi row banao:

$$a_t = x_t W + h_{t-1} U + b$$

Ise `k` numbers ke chaar hisson me kaato, isi order me: $a^f$ forget gate ke liye, $a^i$ input gate ke liye, $a^g$ naye content ke liye, $a^o$ output gate ke liye. Phir, purane cell state $c_{t-1}$ ke saath:

$$c_t = \sigma(a^f) \odot c_{t-1} + \sigma(a^i) \odot \tanh(a^g)$$

$$h_t = \sigma(a^o) \odot \tanh(c_t)$$

Yahan $\sigma(a) = 1 / (1 + e^{-a})$ hai aur $\odot$ jagah jagah guna karta hai.

**Function `read_notes(X, h0, c0, W, U, b)` hai.** `X` `(n, T, d)` hai: note, time, number. `h0` aur `c0` `(n, k)` hain, `W` `(d, 4k)`, `U` `(k, 4k)` aur `b` `(4k,)`. Ye aakhri hidden states $h_T$ aur aakhri cell states $c_T$ lautata hai, dono `(n, k)`. Ise inputs nahi badalne chahiye. Helper `sigmoid` sahi hai.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
