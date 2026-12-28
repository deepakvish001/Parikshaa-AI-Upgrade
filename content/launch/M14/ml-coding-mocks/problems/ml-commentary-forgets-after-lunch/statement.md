**Interviewer:** "This program writes live cricket commentary all day. Its memory is small, so it keeps only the last `W` words. The first `W` outputs are perfect. After that they are wrong, although nothing crashes. Please repair it."

Word number $t$ (from 0) is a row $x_t$ of `d` numbers. From it we make a question, a key and a value:

$$q_t = x_t W_q, \quad k_t = x_t W_k, \quad v_t = x_t W_v$$

$q_t$ and $k_t$ hold $m$ numbers. Word $t$ looks at itself and at the words before it, but only at the newest `W` words. Word $j$ gets the score

$$s_j = \frac{q_t \cdot k_j}{\sqrt{m}} + \text{fade}_{t - j}$$

where $\text{fade}$ is a given list of `W` numbers: `fade[0]` is for the word itself, `fade[1]` for the word just before, and so on. With $E = \sum_j \exp(s_j)$ over all the words that word $t$ looks at, the output is

$$o_t = \sum_j \frac{\exp(s_j)}{E} \, v_j$$

**Repair `write_live(x, wq, wk, wv, fade)`.** `W` is the length of `fade`. Return the outputs, one row for each word. Do not change the inputs.

The starter holds the whole broken program. "Keep the idea of it: the memory must never hold more than `W` words. The sums and the softmax are right. There are two faults, and each of them hides the other."
