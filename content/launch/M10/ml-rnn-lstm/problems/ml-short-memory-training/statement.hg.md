Ek recurrent network ka `U` ke liye gradient nikaalo jab backpropagation `k` steps ke **chunks** me kaata jaata hai, aur batao ki wo full gradient se kitna door hai.

Har row ke liye, $h_0 = 0$ aur $t = 1..T$ ke saath:

$$h_t = \tanh(x_t W + h_{t-1} U + b), \quad o_t = h_t \cdot v, \quad L = \frac{1}{2} \sum_{i,t} (o_{i,t} - y_{i,t})^2$$

Pehla chunk steps 1 se `k` hai, agla `k+1` se `2k`, aur aage aise hi; aakhri chhota ho sakta hai.

- **Forward me kuch nahi katta:** chunk ke ant ka state jaisa hai waisa agle chunk ko milta hai.
- **Backward** me agla chunk is mile hue state ko **fixed number** maanta hai: wo nahi poochhta ki state kaise bana.
- Saare chunks ke weights wahi rehte hain.

*Cut gradient* $G_k$ is niyam ke under har chunk ke loss ke `U` wale slope ka saare chunks par sum hai. *Full gradient* $G$ bina cut ke $L$ ka `U` wala aam slope hai.

**`cut_blame(X, Y, W, U, b, v, k)` likho.** Shapes: `X (N, T, D)`, `Y (N, T)`, `W (D, H)`, `U (H, H)`, `b (H,)`, `v (H,)`. **$G_k$ return karo**, shape `(H, H)`, aur gap

$$\text{gap} = \frac{\|G_k - G\|}{\|G\|}$$

jahan $\|\cdot\|$ saari entries ke squares ke sum ka square root hai. Agar $G$ poora zeros hai, to gap 0 hai. Inputs ko mat badalna. Steps par loop chalao, rows par nahi.
