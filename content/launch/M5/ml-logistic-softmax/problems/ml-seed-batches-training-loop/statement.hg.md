Tay visiting order mein mini-batches se logistic regression train karo. Har plot $i$ ke `d` clues hain aur beej uge to $y_i = 1$, warna $y_i = 0$. Base $b$ aur weights score aur chance dete hain:

$$p_i = \frac{1}{1 + e^{-z_i}}, \quad z_i = b + w_1 x_{i1} + \dots + w_d x_{id}$$

- Shuru mein $b$ aur saare weights 0.
- `passes` passes hain. Har pass saare plots ko ek baar, list `order` ke kram mein, dekhta hai, par pass $e = 0, 1, 2, \dots$ us list mein `e * shift` jagah aage se shuru hota hai aur ant se gol ghoomkar shuru par aata hai.
- Pass ke plots `batch` plots ke batches mein kat-te hain. Pass ka aakhri batch **chhota** ho sakta hai. Batch agle pass mein nahi jaata.
- $|S|$ plots wale batch $S$ ke saare chances **pehle** nikalte hain. Phir, learning rate `rate` ko $r$ maankar, sab ek saath badalte hain:

$$b^{\text{new}} = b - \frac{r}{|S|} \sum_{i \in S} (p_i - y_i), \quad w_j^{\text{new}} = w_j - \frac{r}{|S|} \sum_{i \in S} (p_i - y_i) \, x_{ij}$$

- Har pass ke baad loss **saare** `n` plots par $\log(1 + e^{z_i}) - y_i z_i$ ka mean hai, us waqt ke $b$ aur $w$ se (natural logarithm).

**`train(X, y, order, batch, passes, shift, rate)` likho.** `X` ka shape `(n, d)`, `y` ka `(n,)`, aur `order` mein har row number 0 se `n - 1` ek baar. **Teen cheezein return karo:** har pass ke baad ke loss ka array, aakhri `b`, aur aakhri `d` weights ka array. Inputs mat badalna.
