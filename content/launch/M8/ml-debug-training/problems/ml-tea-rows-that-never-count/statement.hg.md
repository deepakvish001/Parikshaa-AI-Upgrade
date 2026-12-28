Ek chai ka bagaan andaaza lagata hai ki ek khet kitne kilo dega. Model ek purane phone par train hota hai jo ek baar mein sirf `size` rows rakh sakta hai. Zyada memory wali machine jaisa chalne ke liye wo kai chhote batches padhta hai aur phir un sab ke liye **ek** step leta hai. Loop ek junior engineer ne likha hai, aur tum uska review kar rahe ho.

Model ka guess $\hat{y} = x \cdot w$ hai, har column ka ek weight. `train(X, y, w, lr, epochs, size, every, limit)` ko ye **karna chahiye**:

- Ek epoch rows par ek baar jaata hai, diye hue kram mein, `size` rows ke chhote batches mein. Aakhri chhote batch mein jo bacha wahi hota hai, isliye wo chhota ho sakta hai.
- Lagataar `every` chhote batches ek **group** banate hain. Group kabhi agle epoch mein nahi jaata, isliye epoch ke aakhri group mein kam chhote batches ho sakte hain.
- Har group se theek ek step hota hai, chhote group se bhi. Uska step waisa hi hona chahiye jaise uski saari $m$ rows ek saath memory mein hoti. Step se pehle wale $w$ ke saath, group ki $m$ rows par mean squared error ka slope lo:

$$g = \frac{2}{m} \sum_{i \in \text{group}} (x_i \cdot w - y_i) \cdot x_i$$

- Maan lo $s = \|g\| = \sqrt{\sum_j g_j^2}$ uski lambai hai. Agar $s$ `limit` se zyada hai, to $g$ ko $\text{limit} / s$ se guna karo; warna waisa hi rehne do. Phir $w \leftarrow w - \text{lr} \cdot g$.

Function aakhri weights aur saari lambaaiyon $s$ ki list return karta hai, har step ki ek, chhota karne se **pehle** wali. Wo apne inputs nahi badalta.

**Logon ko kya dikhta hai.** `size` 2 aur `every` 4 ka result wahi hona chahiye jo `size` 8 aur `every` 1 ka. Aisa hota bhi hai, jab tak `limit` bahut bada ho aur rows barabar bant jaayen. Chhote `limit` par dono alag hain. Rows barabar na bante to bhi alag hain: ek epoch ke run mein aakhri kuch rows mein kuch bhi likh do, weights wahi rehte hain.

Program chalta hai. **Galti dhoondo aur `train` ko theek karo.**
