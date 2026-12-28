A sorting office turns letters from one language into another. One clerk, the **encoder**, has read the whole letter and left notes: one row of `d` numbers for each word of the source. A second clerk, the **decoder**, writes the new letter word by word. You build one block of the decoder.

A batch holds `B` letters. `Y`, of shape `(B, T, d)`, holds the words written so far; `notes`, of shape `(B, S, d)`, the encoder's rows. Only the first `lens[b]` rows of `notes[b]` are real; the rest is filler and must have no effect.

The block has three parts. Each part reads a cleaned copy of the table and adds its result to the table:

1. $Y \leftarrow Y + \text{attend}(\text{norm}(Y), \text{norm}(Y))$ with the matrices `sq, sk, sv, so`. Word `t` may look only at the written words `0..t`.
2. $Y \leftarrow Y + \text{attend}(\text{norm}(Y), \text{notes})$ with `cq, ck, cv, co`. This is **cross-attention**: the questions come from the writer, keys and values from the notes. Word `t` may look at all real notes of its own letter. The notes are used as they are, without `norm`.
3. $Y \leftarrow Y + \max(0,\ \text{norm}(Y)\, F_1)\, F_2$ with `f1` of shape `(d, m)` and `f2` of shape `(m, d)`.

**norm** works on each row of `d` numbers alone: $(x - \text{mean}) / \sqrt{\text{var} + 10^{-5}}$, where the variance divides by `d`. It has no learned numbers.

**attend(x, z)** computes $Q = x W_q$, $K = z W_k$, $V = z W_v$ and cuts the `d` columns into `heads` equal pieces, in order. Each head has $k = d / \text{heads}$ columns and gives $\text{softmax}(Q K^\top / \sqrt{k})\, V$, with the softmax over the rows it may look at. The heads' results are put side by side again and multiplied by $W_o$. All attention matrices have shape `(d, d)`; there are no biases.

**Write `writer_block(Y, notes, lens, heads, W)`.** `lens` is a whole-number array of shape `(B,)`; `W` is a dictionary with the ten matrices under the names above. Return the new table, of shape `(B, T, d)`. Do not change the inputs.

The program around your function reads the cases and prints the results.
