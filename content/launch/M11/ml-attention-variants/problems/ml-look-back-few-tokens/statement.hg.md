Ek lambe text mein `n` tokens hain, 20000 tak. Kaam bachane ke liye har token sirf **khud ko aur apne se pehle ke `w - 1` tokens** ko dekhta hai. Text ki shuruaat mein dekhne ko kam tokens hote hain, tab wo sirf unhe leta hai jo hain.

`Q` aur `K` ka shape `(n, d)` hai aur `V` ka `(n, p)`. Token $i$ ke liye $B_i$ wo positions $j$ hain jinme $\max(0, i - w + 1) \le j \le i$. Tab

$$a_{ij} = \frac{\exp(Q_i \cdot K_j / \sqrt{d})}{\sum_{m \in B_i} \exp(Q_i \cdot K_m / \sqrt{d})}, \qquad O_i = \sum_{j \in B_i} a_{ij} V_j$$

**`look_back(Q, K, V, w)` likho.** `O` return karo, `(n, p)` shape ka array. `w`, `n` se bada bhi ho sakta hai. Inputs ko mat badalna.

Do baatein yaad rakho. Program ko **384 MB** milte hain, aur jis table mein tokens ke har jode ki jagah ho, wo isme nahi aati. $Q_i \cdot K_j / \sqrt{d}$ ki values kuch hazaar tak ja sakti hain, zero se neeche bhi.
