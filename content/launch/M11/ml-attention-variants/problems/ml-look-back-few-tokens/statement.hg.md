Aisi attention nikaalo jisme har token sirf **khud ko aur apne pehle ke `w - 1` tokens** ko dekhta hai. Text me `n` tokens hain, 20000 tak. Shuru me dekhne ko kam tokens hote hain, tab sirf jo maujood hain wahi lete hain.

`Q` aur `K` ki shape `(n, d)` aur `V` ki `(n, p)` hai. Token $i$ ke liye $B_i$ wo positions $j$ hain jahan $\max(0, i - w + 1) \le j \le i$. Tab

$$a_{ij} = \frac{\exp(Q_i \cdot K_j / \sqrt{d})}{\sum_{m \in B_i} \exp(Q_i \cdot K_m / \sqrt{d})}, \qquad O_i = \sum_{j \in B_i} a_{ij} V_j$$

**`look_back(Q, K, V, w)` likho.** `O` return karo, `(n, p)` shape ka array. `w`, `n` se bada ho sakta hai. Inputs ko mat badalna.

Do warnings. Program **384 MB** use kar sakta hai, aur tokens ki har jodi ke liye jagah wali table usme nahi aati. $Q_i \cdot K_j / \sqrt{d}$ ki values kuch hazaar ho sakti hain, zero se neeche bhi.
