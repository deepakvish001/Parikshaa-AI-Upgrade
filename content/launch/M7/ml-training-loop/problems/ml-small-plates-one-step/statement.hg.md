Us training loop mein **bug dhoondho** jo chhote batches (**plates**) ke har `group` par ek step leta hai. Waada ye hai:

> Har step ke baad ke weights wahi hon jo big batch, group ki saari rows ek saath, deta.

Model $\hat{y} = X w$ hai, mean squared loss ke saath. Batch $B$ ke liye step hai

$$w \leftarrow w - \text{rate} \cdot \frac{2}{|B|} \sum_{i \in B} (x_i^\top w - y_i)\, x_i$$

Har epoch mein rows order mein aati hain, plate by plate. Plates ke size alag ho sakte hain. $m$ plates wale epoch mein $\lceil m / \text{group} \rceil$ groups hain: aakhri mein kam plates ho sakti hain, aur wo bhi baaki jaisa big batch hai. Har epoch naye group se shuru hota hai.

Starter mein `train` hai. Reports:

- 16 rows ki 8 plates aur `group` 4 wale chaar runs big batch se har decimal mein milte hain, kitne bhi epochs baad.
- Sample 1 ka run 0.6 print karta hai. Big batch 0.4 deta hai.
- Sample 2 mein pehle epoch ke pehle group ke baad `w` sahi hai, lekin us epoch ke end mein wo abhi bhi 1 hai. Big batch 2.5 deta hai.

`mean_slope` jaancha ja chuka hai aur sahi hai. **`train(w, X, y, sizes, group, rate, epochs)` theek karo** taaki waada har run mein nibhe. `sizes` mein har plate ki rows ki ginti hai. Final weights return karo aur inputs ko mat badalna.
