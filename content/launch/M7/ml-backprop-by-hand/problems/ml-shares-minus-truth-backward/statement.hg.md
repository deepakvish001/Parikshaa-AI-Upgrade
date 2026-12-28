Ek network dance contest ka judge banta hai. `n` dances mein se har ek ko wo `k` scores deta hai, har class ka ek ("good", "fair" waghera). Softmax ek dance ke scores $s_1, \ldots, s_k$ ko aise hisson mein badalta hai jinka sum 1 hai:

$$p_c = \frac{e^{s_c}}{\sum_j e^{s_j}}$$

Ek insaan judge ne har dance ki sahi class $y$ batayi hai. Ek dance ka loss **cross-entropy** $-\log p_y$ hai, natural log ke saath: sahi class ka hissa bada ho to ye chhota hai. Batch ka loss $L$ rows ke loss jodta hai: `how` `"sum"` ho to unka sum, `"mean"` ho to unka mean.

**`loss_and_push(S, y, how)` likho.** `S` `(n, k)` shape ka float array hai, har dance ki ek row. `y` `(n,)` shape ka integer array hai jisme classes 0 se `k - 1` tak hain. $L$ return karo, jo ek number hai, aur scores ke liye $L$ ka gradient, jo `(n, k)` shape ka array hai:

$$\frac{\partial L}{\partial S_{rc}}$$

Scores ka size 10000 tak ho sakta hai. Loss aur gradient wahan bhi sahi rehne chahiye. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
