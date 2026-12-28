All parts of a small GPT are on your desk. Someone has saved its weights as **one flat list of numbers**. Unpack them, run the model on a text, and tell which words come next.

The model has `V` words, reads at most `C` words at once, works with `d` numbers for each word, and has `L` blocks with `heads` attention heads. The list `flat` holds these parts in this order, each one row by row:

- `E` of shape `(V, d)`, the word table, and `P` of shape `(C, d)`, the place table;
- for every block: `g1 (d)`, `b1 (d)`, `Wa (d, 3d)`, `ba (3d)`, `Wo (d, d)`, `bo (d)`, `g2 (d)`, `b2 (d)`, `F1 (d, 4d)`, `c1 (4d)`, `F2 (4d, d)`, `c2 (d)`;
- `g (d)` and `b (d)` of the last norm.

The run, for a text of `n` word numbers:

1. If the text has more than `C` words, keep only the **last** `C`. Then $x_i = E_{\text{ids}_i} + P_i$, where place 0 is the first word that was kept.
2. Every block does $x \leftarrow x + \text{attn}(\text{norm}(x; g_1, b_1))$ and then $x \leftarrow x + \text{gelu}(\text{norm}(x; g_2, b_2)\, F_1 + c_1)\, F_2 + c_2$.
3. The scores, called **logits**, of the last place are $\text{norm}(x_{\text{last}}; g, b)\, E^\top$. The word table is used again; there is no other output matrix.

$\text{norm}(x; g, b) = g \odot (x - \text{mean}) / \sqrt{\text{var} + 10^{-5}} + b$ on each row, with the variance divided by `d`. **attn(z)** computes $z W_a + b_a$; its first `d` columns are the queries, the next `d` the keys, the last `d` the values. Each is cut in order into `heads` pieces of $k = d / \text{heads}$ columns. Every head gives $\text{softmax}(Q K^\top / \sqrt{k})\, V$, and word `i` sees only words `0..i`. The pieces are joined again, multiplied by $W_o$, and $b_o$ is added. `norm` and `gelu` are ready in the starter:

$$\text{gelu}(a) = \frac{a}{2} \left(1 + \tanh\left(\sqrt{2 / \pi}\, (a + 0.044715\, a^3)\right)\right)$$

**Write `next_words(flat, sizes, ids, k)`.** `flat` is a 1-D float array, `sizes` the tuple `(V, C, d, heads, L)`, `ids` a 1-D whole-number array. Return three things: the logits of the last place, shape `(V,)`; the `k` most likely next words, best first; and their chances, by the softmax over **all** `V` words. If two logits are equal, the smaller word number comes first. Do not change the inputs: the same `flat` is used for several texts.

The program around your function reads the cases and prints the results.
