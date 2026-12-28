A quiz app has one long passage and many possible endings. A tiny language model must say how likely each ending is after the passage. The passage is the same for all endings, so reading it again each time is a waste.

The model has one attention head. The word with number $w$ at position $t$ (the first word of the passage has $t = 0$) becomes the row

$$x_t = E_w + t \cdot u$$

Its query, key and value are $q_t = x_t W_q$, $k_t = x_t W_k$ and $v_t = x_t W_v$, each with `h` numbers. A position looks at itself and at everything before it:

$$o_t = \sum_{j \le t} a_{t,j} \, v_j$$

Here $a_{t,j}$ is the softmax, over all $j \le t$, of $q_t \cdot k_j / \sqrt{h}$. The scores of the **next** word are the `V` numbers $o_t U$. Their softmax gives the chances of the next word. There is nothing else in the model: no extra layer, no residual path.

An ending $e_1, \dots, e_m$ stands right after the passage, so its first word is at position `n`. Its score is the sum of natural logarithms

$$\sum_{i=1}^{m} \log P(e_i \mid \text{passage}, e_1, \dots, e_{i-1})$$

**Write `score_endings(prompt, endings, E, u, Wq, Wk, Wv, U)`.** `prompt` is an integer array of length `n`, and `endings` a list of integer arrays, which may differ in length. Return a float array with one score for each ending, in the same order. Every ending is judged alone: it never sees another ending. Raw scores can be in the hundreds or more, so take care with `exp` and `log`. Do not change the inputs.
