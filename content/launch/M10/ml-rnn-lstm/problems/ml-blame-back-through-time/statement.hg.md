Ek recurrent network address ke har tukde ka type batata hai (house, street, city, ...). Uska loss aur har weight ke liye loss ka gradient nikaalo.

Har row ke liye state zeros se shuru hoti hai, $h_0 = 0$, aur har step $t = 1..T$ par

$$h_t = \tanh(x_t W + h_{t-1} U + b), \quad z_t = h_t V + c, \quad p_t = \text{softmax}(z_t)$$

`Y[i, t]` sahi type hai, 0 se `K-1` tak ka number, ya `-1` jab tukda unmarked ho. Unmarked tukda loss me kuch nahi jodta, par state phir bhi badalta hai. **Poore batch** me $M$ marked tukde hon, to loss hai

$$L = -\frac{1}{M} \sum_{\text{marked } (i,t)} \log p_t[Y_{i,t}]$$

natural logarithm ke saath.

**`loss_and_blame(X, Y, W, U, b, V, c)` likho.** Shapes: `X (N, T, D)`, `Y (N, T)` integers, `W (D, H)`, `U (H, H)`, `b (H,)`, `V (H, K)`, `c (K,)`. **`loss, dW, dU, db, dV, dc` return karo:** loss aur har weight ka exact gradient, apne weight ki shape me. Har step par wahi weights chalte hain, isliye unka gradient saare steps aur rows par judta hai. Der wale step ki galti **saare** pehle wale steps tak peeche jaati hai.

Kam se kam ek tukda marked hai. Scores `z` kai sau tak ho sakte hain; loss finite rehna chahiye. Inputs ko mat badalna. Steps par loop chalao, rows par nahi.
