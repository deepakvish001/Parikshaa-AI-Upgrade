Har noise level ke liye model ka denoising score matching loss, best mumkin score ke loss se compare karo.

**`arrow_lesson(photos, sigmas, pick, level, E, S)` likho.** `photos` `(m, d)`, `sigmas` `(L,)`, `pick` aur `level` `(b,)`, `E` (noise) aur `S` (model ke arrows) `(b, d)`. Row `i` photo `pick[i]` aur `sigmas[level[i]]` use karti hai, dono 0 se:

$$y = p + \sigma e$$

Lesson $\nabla_y \log N(y;\ p, \sigma^2)$ hai, jahan $N(y; p, \sigma^2)$ photo $p$ ke aas-paas har disha mein variance $\sigma^2$ wali Gaussian density hai. Row ka loss:

$$\sigma^2 \, \| s - \nabla_y \log N(y;\ p, \sigma^2) \|^2$$

Model ko $p$ pata nahi. **Best arrow** hai

$$\nabla_y \log \frac{1}{m} \sum_{j=1}^{m} N(y;\ p_j, \sigma^2)$$

**Do arrays return karo:**

- `table` `(L, 2)`: har level par uski rows ka average loss, model ke arrows se, aur best arrows se; bina row wale level ke liye `0, 0`.
- `clean` `(b, d)`: saaf photo ka andaza: jo formula best arrow se $y$ diye hone par average saaf photo deta hai, wahi model ke $s$ par lagao.

Kuch noise numbers bahut bade hain. Inputs ko mat badalna.
