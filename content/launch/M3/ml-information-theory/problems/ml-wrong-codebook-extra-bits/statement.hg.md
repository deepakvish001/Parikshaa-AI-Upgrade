Purani codebook se har message ke average bits, aur perfect codebook ke muqable kitne bits barbaad, lautao.

Shares $q$ ke liye bani codebook message $i$ par $\log_2 \frac{1}{q_i}$ bits lagati hai (fractions allowed). Is saal ke shares $p$:

$$\text{old} = \sum_{i:\ p_i > 0} p_i \cdot \log_2 \frac{1}{q_i}$$

$$\text{best} = \sum_{i:\ p_i > 0} p_i \cdot \log_2 \frac{1}{p_i}$$

**`old_book_cost(new_counts, old_counts)` likho.** Dono same lambai ke 1-D poore numbers ke arrays; har ek ko uske sum se divide karke $p$ aur $q$.

**`old` aur `old - best` return karo**, har message ke barbaad bits.

Koi message is saal bheja gaya par pichhle saal **kabhi nahi**, to dono ke liye `np.inf`. Is saal na bheja message kuch nahi lagta. Inputs ko mat badalna. Aas paas ka program cases padhta hai aur results print karta hai.
