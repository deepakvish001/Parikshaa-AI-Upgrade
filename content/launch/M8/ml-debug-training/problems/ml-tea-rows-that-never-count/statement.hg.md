Us training loop mein **bug dhoondho** jo kai chhote batches padhkar un sab ke liye **ek** step leta hai.

Model $\hat{y} = x \cdot w$ hai. **`train(X, y, w, lr, epochs, size, every, limit)` ko:**

- har epoch mein rows par ek baar, order mein, `size` rows ke chhote batches mein chalna hai (aakhri chhota ho sakta hai);
- lagaatar `every` chhote batches ek **group** banate hain. Group agle epoch mein nahi jaata, to aakhri group mein kam chhote batches ho sakte hain.
- Har group theek ek step deta hai, chhota group bhi, waisa hi jaise uski saari $m$ rows ek saath memory mein hon. Step se pehle wale $w$ ke saath:

$$g = \frac{2}{m} \sum_{i \in \text{group}} (x_i \cdot w - y_i) \cdot x_i$$

- $s = \|g\| = \sqrt{\sum_j g_j^2}$ lo: $s$, `limit` se zyada ho to $g$ ko $\text{limit} / s$ se multiply karo. Phir $w \leftarrow w - \text{lr} \cdot g$.

Final weights aur saari lambaiyon $s$ ki list return karo, har step ki ek, chhota karne se **pehle** wali. Inputs ko mat badalna.

**Log kya dekhte hain.** `size` 2 aur `every` 4 ka result `size` 8 aur `every` 1 jaisa hona chahiye. Hota hai jab tak `limit` bahut badi ho aur rows poori baant jaayein. Chhoti `limit` par farak aata hai. Uneven rows par bhi: aakhri kuch rows mein kuch bhi likh do, weights wahi rehte hain.

**Dhoondho kya galat hai aur `train` theek karo.**
