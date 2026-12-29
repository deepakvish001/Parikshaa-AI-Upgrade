Find prefix-free code word lengths with the smallest average length, and compare with entropy and rounded lengths.

Only two signals (dot, dash), no pauses between letters. So each letter needs its own word and no word may start another. Every word has at least one signal, even with one letter.

Letter $i$ came $c_i$ times out of $N$, share $p_i = c_i / N$. With word length $l_i$:

$$\text{average} = \sum_i p_i \cdot l_i$$

**Write `shortest_words(counts)`.** `counts` is a 1-D integer array.

**Return four things:**

- `lengths`: word length per letter, in input order, for a code with the **smallest possible average** (any such);
- `average`: that average;
- `floor`: $\sum_i p_i \cdot \log_2 \frac{1}{p_i}$, which no code beats;
- `rounded`: the average if letter $i$ gets $\log_2 \frac{1}{p_i}$ rounded **up**, at least 1.

The surrounding program reads the cases and prints the results.
