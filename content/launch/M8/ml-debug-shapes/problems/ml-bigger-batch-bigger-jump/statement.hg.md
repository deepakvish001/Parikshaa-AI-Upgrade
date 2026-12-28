Ek chhota linear model seekhta hai ki train kitne minute late hogi. Uska guess $\hat{y} = x \cdot w + b$ hai, jahan $x$ mein train ke `k` numbers hain, $w$ mein `k` weights aur $b$ bias hai. Saare weights aur bias 0 se shuru hote hain.

`one_pass` `n` rows par ek baar, **diye gaye kram mein**, `size` rows ke batches mein jaata hai. Aakhri batch mein bachi hui rows hoti hain, isliye wo chhota ho sakta hai. $m$ rows wale batch ka loss hai

$$L = \frac{1}{m} \sum_{i} (\hat{y}_i - y_i)^2$$

jahan sum is batch ki rows par hai aur $y_i$ asli deri hai. Har batch ke baad dono parameters learning rate $\eta$ (`lr`) se ek seedha step lete hain, aur gradients is step se **pehle** wali values par nikalte hain:

$$w \leftarrow w - \eta \frac{\partial L}{\partial w} \qquad b \leftarrow b - \eta \frac{\partial L}{\partial b}$$

1 row ke batch se training theek chalti hai. 32 ke batch aur usi `lr` se weights ud jaate hain. Kisi ne batch ki har row do baar likh kar bhi dekhi: loss wahi raha, par step dugna lamba nikla.

Program bina error ke chalta hai. **Galti dhoondo aur `one_pass(x, y, size, lr)` ko theek karo.** `x` ki shape `(n, k)` hai aur `y` ki shape `(n,)`. Aakhri weights, shape `(k,)`, aur aakhri bias return karo. Inputs ko mat badalna. Function ke aas paas ka padhna aur print karna sahi hai.
