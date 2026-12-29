Mean squared error wale ek sigmoid neuron par gradient descent ka ek step karo.

`X` (`n` rows, `d` columns) ki row $i$ ke liye:

$$z_i = x_i \cdot w + b \qquad p_i = \frac{1}{1 + e^{-z_i}}$$

Yahan $x_i$ row hai, $w$ mein har column ka ek weight hai, $b$ bias hai aur $e$ natural log ka base. Sach $y_i$ 0 ya 1 hai. **Loss** saari `n` rows ka mean hai:

$$L = \frac{1}{n} \sum_{i=1}^{n} (p_i - y_i)^2$$

Learning rate `lr`, yaani $r$, ke saath har weight aur bias apne slope ke ulti taraf chalte hain:

$$w_j \leftarrow w_j - r \cdot \frac{\partial L}{\partial w_j} \qquad b \leftarrow b - r \cdot \frac{\partial L}{\partial b}$$

Saare slopes **purane** `w` aur `b` par liye jaate hain.

**`nudge(X, y, w, b, lr)` likho.** Slopes haath se nikaalo, phir code karo. `X` ka shape `(n, d)` hai, `y` ka `(n,)`, `w` ka `(d,)`; `b` aur `lr` numbers hain.

**Return karo** naya `w`, naya `b` aur step se **pehle** ka loss. Inputs ko mat badalna. Score $z_i$ lakhon mein ho sakta hai.
