Repair `write_live(x, wq, wk, wv, fade)`, live commentary with a memory of only the last `W` words. The first `W` outputs are perfect; after that they are wrong, with no crash. Keep the idea: the memory never holds more than `W` words. The sums and softmax are right. There are two faults, each hiding the other.

**What it should do.** `W` is the length of `fade`. Word $t$ (from 0) is a row $x_t$ of `d` numbers:

$$q_t = x_t W_q, \quad k_t = x_t W_k, \quad v_t = x_t W_v$$

$q_t$, $k_t$ hold $m$ numbers. Word $t$ looks at itself and earlier words, but only the newest `W`. Word $j$ scores

$$s_j = \frac{q_t \cdot k_j}{\sqrt{m}} + \text{fade}_{t - j}$$

`fade[0]` is for the word itself, `fade[1]` for the one just before, and so on. With $E = \sum_j \exp(s_j)$ over the words looked at:

$$o_t = \sum_j \frac{\exp(s_j)}{E} \, v_j$$

**Return the outputs, one row per word.** Do not change the inputs.
