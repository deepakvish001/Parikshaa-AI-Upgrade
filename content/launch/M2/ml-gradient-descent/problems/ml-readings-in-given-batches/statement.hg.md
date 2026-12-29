Linear model $\hat{y} = x \cdot w + b$ ko di hui row order me mini-batch gradient descent se train karo.

Batch $B$ ka loss mean squared miss ka aadha hai:

$$L_B(w, b) = \frac{1}{2 |B|} \sum_{i \in B} (x_i \cdot w + b - y_i)^2$$

$w = 0$, $b = 0$ se shuru. Epoch $e$ me rows `orders` ki row $e$ ke order me lo, aage se `size` rows ke batches me kaato; **aakhri batch chhota ho sakta hai** aur baaki jaisa hi use hota hai. Har batch ke liye:

$$w \leftarrow w - \eta \nabla_w L_B, \quad b \leftarrow b - \eta \frac{\partial L_B}{\partial b}$$

Dono slopes update se pehle ki values par. $\eta$ `lr` hai.

**`train_in_batches(X, y, orders, size, lr)` likho.** `X` ki shape `(n, d)`, `y` ki `(n,)`, aur `orders` shape `(E, n)` ka integer array jiski rows `0` se `n - 1` ke orders hain. `size` `n` se bada ho to saari rows ek batch.

**`(losses, w, b)` return karo:** `losses` me har epoch ke end ke weights se **saari** `n` rows ka loss; `w`, `b` final. Inputs ko mat badalna.

Aas paas ka program har maange gaye batch size ke liye shuru se train karta hai aur results print karta hai.
