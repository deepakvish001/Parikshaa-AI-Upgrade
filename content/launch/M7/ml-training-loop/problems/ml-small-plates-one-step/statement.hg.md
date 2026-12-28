**Bug dhoondho.** Ek bada batch memory mein nahi aata. Isliye uski rows chhoti **plates** par parosi jaati hain, ek ke baad ek plate, aur weights har `group` plates par ek step lete hain. Waada ye hai ki koi farq na bata sake:

> Har step ke baad weights wahi hain jo bada batch, yaani group ki saari rows ek saath, deta.

Model $\hat{y} = X w$ hai, mean squared loss ke saath. Rows ke ek batch $B$ ke liye step ye hai

$$w \leftarrow w - \text{rate} \cdot \frac{2}{|B|} \sum_{i \in B} (x_i^\top w - y_i)\, x_i$$

Har epoch mein rows kram se aati hain, plate dar plate. Plates ke size alag ho sakte hain. $m$ plates wale epoch mein $\lceil m / \text{group} \rceil$ groups hote hain: aakhri group mein kam plates ho sakti hain, aur wo bhi baaki jaisa hi ek bada batch hai. Har epoch naye group se shuru hota hai.

Starter mein program `train` hai. Ye reports aayi hain:

- 16 rows ki 8 plates aur `group` 4 wale chaar runs har decimal mein bade batch se milte hain, chahe kitne bhi epochs hon.
- Sample 1 ka run 0.6 print karta hai. Bada batch 0.4 deta hai.
- Sample 2 ke run mein pehle epoch ke pehle group ke baad `w` sahi hai, par us epoch ke ant mein wo abhi bhi 1 hai. Bada batch wahan 2.5 deta hai.

`mean_slope` check ho chuka hai aur sahi hai. **`train(w, X, y, sizes, group, rate, epochs)` ko theek karo** taaki waada har run mein nibhe. `sizes` mein har plate ki rows ki ginti hai. Final weights return karo aur inputs ko mat badalna.
