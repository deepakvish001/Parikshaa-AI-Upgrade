Ek linear model ko **ek chhote batch** par baar baar train karo, aur batao ki usne use seekh liya, phat gaya ya atak gaya.

Model $\hat{y} = Xw + b$ hai. `w` aur `b` sab 0 se shuru hote hain. Loss mean squared miss hai, aur ek step `w` aur `b` ko **saath** hilata hai, slopes purani values par:

$$L = \frac{1}{n} \sum_{i} (\hat{y}_i - y_i)^2$$

$$w \leftarrow w - \text{rate} \cdot \frac{2}{n} X^\top (\hat{y} - y), \quad b \leftarrow b - \text{rate} \cdot \frac{2}{n} \sum_{i} (\hat{y}_i - y_i)$$

**`learn_by_heart(x, y, rate, bar, most)` likho.** `x` ka shape `(n, d)` aur `y` ka `(n,)` hai. 0 steps ke baad ka loss dekho, 1 step ke baad ka, aur aage, aur in mein se pehli sach baat par ruko:

1. loss zyada se zyada `bar` hai: word `learned`;
2. loss `1000000` se upar hai: word `blown`;
3. `most` steps ho gaye: word `stuck`.

**Return karo** `(word, steps, loss)`: word, kitne steps hue aur us waqt ka loss. Inputs ko mat badalna.
