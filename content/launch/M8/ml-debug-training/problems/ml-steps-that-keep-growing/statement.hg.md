Linear model ke mini-batch training loop mein **bug dhoondho** jiske steps badhte jaate hain.

Row $x$ ke liye model $\hat{y} = x \cdot w + b$ kehta hai.

**`train(X, y, w, b, lr, epochs, size)` ko:**

- har epoch mein rows par ek baar, diye order mein, `size` rows ke batches mein chalna hai (aakhri chhota ho sakta hai);
- $m$ rows ke har batch (uska apna $m$) ke liye abhi ke $w$ aur $b$ par mean squared error lena hai:

$$L = \frac{1}{m} \sum_{i=1}^{m} (x_i \cdot w + b - y_i)^2$$

- iska gradient $w$ ke liye $\frac{2}{m} \sum_i (x_i \cdot w + b - y_i) \, x_i$ aur $b$ ke liye $\frac{2}{m} \sum_i (x_i \cdot w + b - y_i)$ hai;
- dono ko saath badlo, har batch par ek baar: $w \leftarrow w - lr \cdot \nabla_w L$ aur $b \leftarrow b - lr \cdot \nabla_b L$.

Final `w` aur `b` return karo. `X` ka shape `(n, d)`, `y` `(n,)`, `w` `(d,)`. Inputs ko mat badalna.

**Log kya dekhte hain.** Ek batch aur ek epoch par jawab sahi hai. Zyada batches mein guess asli value ke aar paar jhoolta hai, har baar chauda, aur jis step ke baad har row fit ho jaaye, agle steps use phir door le jaate hain.

**Dhoondho kya galat hai aur `train` theek karo.** Baaki program sahi hai.
