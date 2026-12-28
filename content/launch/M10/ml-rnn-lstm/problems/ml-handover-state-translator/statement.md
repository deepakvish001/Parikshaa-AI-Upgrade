A program turns station boards from Hindi into English. A first network, the **reader**, takes in the whole Hindi line. Its final state is the only thing handed to a second network, the **writer**, which produces the English line word by word.

Both use the same kind of step, each with its own weights. `e` is the row of the word table `E` for the word that is fed in:

$$h = \tanh(e W + h_{prev} U + b)$$

**Reader.** It starts with zeros and reads the `src_len[i]` real words of row `i` (at least 1). Padding after them must not change the state.

**Writer.** It starts with the reader's state of that row. At each place `j = 0..M-1` it is fed one word, makes a step, and gives the scores $z = h V + c$ over its `K` words. Its **pick** is the word with the largest score; on a tie, the smallest word number. What is fed in:

- at `j = 0`: the start word `go`;
- at `j > 0` with `truth[i, j] = 1`: the right word of the place before, `tgt[i, j-1]`;
- at `j > 0` with `truth[i, j] = 0`: the writer's **own pick** of the place before.

`truth[i, 0]` has no meaning. Whatever is fed in, the loss of a place compares the scores with the right word `tgt[i, j]`: it is $-\log \text{softmax}(z)[tgt_{i,j}]$, natural logarithm. Only the first `tgt_len[i]` places (at least 1) of a row are real.

**Write `handover(src, src_len, tgt, tgt_len, truth, go, enc, dec)`.** `src` is `(N, S)`, `tgt` and `truth` are `(N, M)`, all integers. `enc` holds `E (P, D), W (D, H), U (H, H), b (H,)`; `dec` holds `E (K, G), W (G, H), U (H, H), b (H,), V (H, K), c (K,)`. Return the **mean loss over all real target places of the batch** and an integer array `(N, M)` of the picks, with `-1` at padding. Padding holds leftover word numbers. Do not change the inputs. Loop over places, not over rows.
