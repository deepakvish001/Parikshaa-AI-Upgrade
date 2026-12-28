Ek dance judge ke score card ki nakal ek **sigmoid neuron** karta hai. Har performance `X` ki ek row hai, jo `n` rows aur `d` columns ki table hai, card ke har point ke liye ek column. Neuron row $i$ ko 0 aur 1 ke beech ke number mein badalta hai:

$$z_i = x_i \cdot w + b \qquad p_i = \frac{1}{1 + e^{-z_i}}$$

Yahan $x_i$ wo row hai, $w$ mein har column ka ek weight hai, $b$ bias hai aur $e$ natural log ka base hai. Judge ka asli faisla $y_i$ hai, jo 0 ya 1 hai. **Loss** poore batch par, yaani saari `n` rows par, mean squared error hai:

$$L = \frac{1}{n} \sum_{i=1}^{n} (p_i - y_i)^2$$

**Gradient descent** ka ek step har weight ko aur bias ko loss ke apne slope ke ulti taraf thoda hilata hai. Number $r$ learning rate `lr` hai:

$$w_j \leftarrow w_j - r \cdot \frac{\partial L}{\partial w_j} \qquad b \leftarrow b - r \cdot \frac{\partial L}{\partial b}$$

Saare slopes **purane** `w` aur `b` par liye jaate hain.

**`nudge(X, y, w, b, lr)` likho.** Slopes pehle haath se nikalo, phir code karo. `X` ka shape `(n, d)` hai, `y` ka `(n,)`, `w` ka `(d,)`; `b` aur `lr` numbers hain. Naya `w`, naya `b` aur step se **pehle** ka loss return karo. Inputs ko mat badalna. Score $z_i$ laakhon mein bhi ja sakta hai.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
