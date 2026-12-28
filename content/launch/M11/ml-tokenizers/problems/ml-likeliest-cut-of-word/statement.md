A letter sorting office gets place names written without blanks. It has a list of `v` **pieces** (short strings) and knows how often each piece is used. From this it wants to split a name into the pieces that are most likely together.

Piece `k` has the probability $p_k$. The pieces of a split are taken as independent, so the probability of a split is the product of its pieces. Products of many small numbers become too small to store, so the office keeps logarithms, as whole numbers:

$$s_k = \text{round}(1000 \cdot \ln p_k)$$

The score of a split is the **sum** of the scores of its pieces, and the best split has the largest sum. All scores are 0 or less.

A split must cover the whole name, in order, with no gap and no overlap. If a single letter is **not** in the list as a piece of one letter, that letter may also be used alone as an **unknown** piece: it has the id `-1` and the score `miss`. This is allowed at every place where such a letter stands, even if longer pieces cover it too. A letter that is in the list can never be unknown.

Several splits may have the same best score. Then take the one with the **fewest pieces**. If there are still several, compare them from the left: at the first place where they differ, take the one with the **longer** piece.

**Write `best_cut(name, pieces, scores, miss)`.** `name` is a string, `pieces` a list of different strings, `scores` a 1-D integer array of shape `(v,)`, `miss` a whole number. The id of `pieces[k]` is `k`. Return the best score and the list of ids. Do not change the inputs.

The program around your function reads the cases and prints the results.
