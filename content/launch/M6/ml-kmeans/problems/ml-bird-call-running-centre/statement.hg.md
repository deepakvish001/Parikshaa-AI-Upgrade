Chhote batches mein aati pakshi ki aawaazon se `k` centres update karo, purani calls store kiye bina.

Har call `d` numbers ki row hai. Har centre $j$ ki ginti $m_j$ rakho; sab `0` se shuru aur **kabhi reset nahi** hoti. Calls kram mein, ek baar mein `batch` (aakhri chhota ho sakta hai). Har batch ke liye:

1. Batch se **pehle** wale centres ke saath batch ki har call sabse chhoti squared distance wale centre ko do (tie: sabse chhota centre number).
2. Batch ki calls par kram mein chalo. Centre $j$ ko di call $x$ ke liye pehle $m_j$ mein 1 jodo, phir

$$c_j \leftarrow c_j + \frac{1}{m_j} (x - c_j)$$

**`running_centres(calls, start, batch)` likho.** `calls` `(n, d)` shape ka float array hai, `start` `(k, d)` shape mein pehle centres. **Aakhri centres**, shape `(k, d)`, **aur `k` aakhri gintiyan return karo**. Inputs mat badalna.
