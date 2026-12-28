Ek post office ek chhota recurrent network train karta hai jo address ko tukda dar tukda padhta hai aur har tukde ki kism batata hai (house, street, city, ...). Training ke liye loss aur har weight ke liye uska slope chahiye.

Har row ki state zeros se shuru hoti hai, $h_0 = 0$, aur har step $t = 1..T$ par

$$h_t = \tanh(x_t W + h_{t-1} U + b), \quad z_t = h_t V + c, \quad p_t = \text{softmax}(z_t)$$

`Y[i, t]` sahi kism hai, 0 se `K-1` tak ka number, ya `-1` jab kisi ne is tukde par nishaan nahi lagaya. Bina nishaan wala tukda loss mein kuch nahi jodta, par state ko phir bhi badalta hai. Agar **poore batch** mein $M$ nishaan wale tukde hain, to loss ye hai

$$L = -\frac{1}{M} \sum_{\text{marked } (i,t)} \log p_t[Y_{i,t}]$$

natural logarithm ke saath.

**`loss_and_blame(X, Y, W, U, b, V, c)` likho.** Shapes: `X (N, T, D)`, `Y (N, T)` integers, `W (D, H)`, `U (H, H)`, `b (H,)`, `V (H, K)`, `c (K,)`. `loss, dW, dU, db, dV, dc` return karo: loss aur har weight ke liye uska exact gradient, har ek apne weight ke shape mein. Wahi weights har step par kaam karte hain, isliye unka gradient saare steps aur rows par judta hai, aur baad ke step ki galti **saare** pehle steps tak pahunchti hai.

Kam se kam ek tukde par nishaan hai. Scores `z` kai sau tak ke ho sakte hain; loss finite rehna chahiye. Inputs ko mat badalna. Steps par loop chalao, rows par nahi.
