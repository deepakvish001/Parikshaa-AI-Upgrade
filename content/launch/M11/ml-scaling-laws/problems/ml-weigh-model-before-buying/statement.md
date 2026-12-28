A team has a fixed budget. Before it rents one machine it wants four numbers for a planned decoder, worked out on paper.

**The model.** It has `V` words, width `d`, `L` equal layers, `h` query heads and `g` key-value heads. One head has width $k = d / h$. No matrix has a bias.

- An embedding table of $V \times d$.
- In each layer, four attention matrices: queries $d \times d$, keys $d \times gk$, values $d \times gk$, output $d \times d$.
- In each layer, a gated feed-forward part: **three** matrices, each with $d \cdot f$ numbers.
- In each layer two norms, and one more norm after the last layer. A norm holds $d$ numbers.
- An output head of $d \times V$. If `tied` is 1, it is the embedding table itself, so it adds no new numbers.

**The four numbers.**

1. $P$, the count of all parameters.
2. The training flops for `D` tokens, read in rows of `s` tokens:

$$F = 3 \cdot D \cdot (2M + 4 \cdot L \cdot d \cdot s)$$

Here $M$ counts the numbers in all matrices that a token is **multiplied** by: attention, feed-forward and the output head, tied or not. Looking up an embedding is not a multiplication, and norms are left out.

3. The training memory in bytes. The weights take `p` bytes for each parameter, and the gradients `p` bytes more. Adam keeps **two** more numbers for each parameter, always 4 bytes each.
4. The cache in bytes when `b` rows of `s` tokens are being written. Every layer keeps the keys and the values of every token, for its `g` key-value heads, with `p` bytes a number.

**Write `weigh_model(V, d, L, h, g, f, tied, s, D, p, b)`** and return the four whole numbers in this order. They must be exact.
