Keys and values of old tokens fill the memory. To save space, each row is stored with only `b` bits a number. How far does the answer move?

**Storing a row.** Let $lo$ and $hi$ be the smallest and largest number **of that row**. With $b$ bits there are $2^b$ levels, from $lo$ to $hi$, so the step is

$$step = \frac{hi - lo}{2^b - 1}$$

Each number $x$ gets the whole-number code $c = \lfloor (x - lo) / step + 0.5 \rfloor$, and it is read back as $lo + c \cdot step$. If all numbers of the row are equal, the step is 0, every code is 0 and the row is read back unchanged.

**Attention.** Token $i$ has a query $q_i$, a key $k_i$ (length $d$) and a value $v_i$ (length $m$). When it comes, its key row and its value row are stored as above, each with its own $lo$ and step. The query is never stored and stays exact. The output of token $i$ uses the read-back rows of tokens $j \le i$, **its own included**:

$$o_i = \sum_{j \le i} a_j v_j, \quad a_j = \frac{\exp(q_i \cdot k_j / \sqrt{d})}{\sum_{l \le i} \exp(q_i \cdot k_l / \sqrt{d})}$$

**Write `few_bit_cache(Q, K, V, b)`.** `Q` and `K` have shape `(n, d)`, `V` has shape `(n, m)`. Return two things: the outputs, shape `(n, m)`, and the **largest absolute difference** between any number of these outputs and the same number computed from the exact `K` and `V`. Do not change the inputs.

The program around your function reads the cases and prints the results.
