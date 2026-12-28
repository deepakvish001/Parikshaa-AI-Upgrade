Lambi training se pehle samajhdar log ek jaldi wala test karte hain: **ek hi chhote batch** par baar baar train karte hain. Sahi training loop un chand rows ko rat leta hai aur loss lagbhag zero tak gir jaata hai. Aisa na ho to slope, rate ya data mein kuch galat hai, aur lambi training se fayda nahi hoga.

Model bina curve wala ek neuron hai: $\hat{y} = Xw + b$. `w` ke saare numbers aur `b` 0 se shuru hote hain. Loss mean squared miss hai, aur ek step `w` aur `b` ko **ek saath** hilata hai, slopes purani values par liye jaate hain:

$$L = \frac{1}{n} \sum_{i} (\hat{y}_i - y_i)^2$$

$$w \leftarrow w - \text{rate} \cdot \frac{2}{n} X^\top (\hat{y} - y), \quad b \leftarrow b - \text{rate} \cdot \frac{2}{n} \sum_{i} (\hat{y}_i - y_i)$$

**`learn_by_heart(x, y, rate, bar, most)` likho.** `x` ki shape `(n, d)` aur `y` ki shape `(n,)` hai. 0 steps ke baad loss dekho, 1 step ke baad dekho, aur aise hi aage, aur inmein se jo pehle sach ho wahin ruk jao:

1. loss `bar` se zyada nahi hai: word `learned` hai;
2. loss `1000000` se upar hai: word `blown` hai;
3. `most` steps ho chuke hain: word `stuck` hai.

`(word, steps, loss)` return karo: word, kiye gaye steps ki ginti aur us waqt ka loss. Inputs ko mat badalna.
