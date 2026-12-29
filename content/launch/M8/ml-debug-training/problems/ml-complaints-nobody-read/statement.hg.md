Random batches aur **dropout** (har step mein poore batch ke liye kuch features band) wale logistic regression training loop mein **bug dhoondho**.

`Dice(seed)` aur `sigmoid(z)` $= \frac{1}{1 + \exp(-z)}$ sahi hain aur waise hi rehte hain. `draw(k)` generator ke agle `k` numbers deta hai, har ek kam se kam 0 aur 1 se neeche.

**`train(X, y, w, b, lr, rate, size, steps, seed)` ko** `Dice(seed)` ki ek stream, uske pehle number se, isi order mein use karni chahiye. `steps` steps mein se har ek mein:

- Agle `size` numbers $u$ lo. Har ek row number $\lfloor u \cdot n \rfloor$ chunta hai, 0 se. Do baar chuni row do baar gini jaati hai.
- Agle `d` numbers lo, har feature ka ek, order mein. Feature $j$ tab **rakha** jaata hai jab uska number kam se kam `rate` ho.
- Chuni rows mein band features ki jagah 0 rakho aur rakhe hue ko $1 - \text{rate}$ se divide karo: ye $\tilde{x}$ hai.
- $p_i = \text{sigmoid}(\tilde{x}_i \cdot w + b)$ ke saath dono ko saath hilao, `size` picks par sum karke:

$$w \leftarrow w - \frac{lr}{\text{size}} \sum_{i} (p_i - y_i) \, \tilde{x}_i \qquad b \leftarrow b - \frac{lr}{\text{size}} \sum_{i} (p_i - y_i)$$

Final `w`, final `b` aur `picked` return karo: `n` rows mein har ek kitni baar chuni gayi. Inputs ko mat badalna.

**Log kya dekhte hain.** Sainkdon steps ke baad bhi kuch weights theek shuru ki values par hain. Kuch rows sainkdon baar chuni gayin, zyada tar kabhi nahi. Doosra seed doosron ko chhodta hai, tasveer wahi. Ek step ki training sahi hai.

**Dhoondho kya galat hai aur `train` theek karo.**
