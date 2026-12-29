Linear model ke mini-batch gradient descent ke ek pass mein **bug dhoondho**.

Model $\hat{y} = x \cdot w + b$ guess karta hai, jahan $x$ mein `k` numbers, $w$ mein `k` weights aur $b$ bias hai. Sab 0 se shuru.

`one_pass` `n` rows par ek baar chalta hai, **diye hue order mein**, `size` rows ke batches mein. Aakhri batch chhota ho sakta hai. $m$ rows wale batch ka loss us batch ki rows par hai:

$$L = \frac{1}{m} \sum_{i} (\hat{y}_i - y_i)^2$$

Har batch ke baad dono parameters learning rate $\eta$ (`lr`) se ek step lete hain, is step se **pehle** ki values wale gradients se:

$$w \leftarrow w - \eta \frac{\partial L}{\partial w} \qquad b \leftarrow b - \eta \frac{\partial L}{\partial b}$$

1 row ke batches mein training theek hai. 32 ke batches aur same `lr` par weights ud jaate hain. Batch ki har row do baar likhne par loss same raha, lekin step do guna lamba aaya.

**Dhoondho kya galat hai aur `one_pass(x, y, size, lr)` theek karo.** `x` ka shape `(n, k)` aur `y` ka `(n,)` hai. Final weights, shape `(k,)`, aur final bias return karo. Inputs ko mat badalna. Function ke aas paas ka reading aur printing sahi hai.
