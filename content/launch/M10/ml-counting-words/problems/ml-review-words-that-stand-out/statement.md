Many tea shops collect reviews. In every shop the most common words are the same: "good", "chai", "shop". The owner of one shop wants the words that are said **more often here than elsewhere**.

`counts[i, w]` says how often word $w$ stands in the reviews of shop $i$. Look at one shop. Let $a_w$ be its count of word $w$ and $A$ the sum of all its counts. Let $b_w$ be the count of word $w$ in all **other** shops together (this shop left out) and $B$ the sum of these. $V$ is the number of columns, and $s > 0$ is added to every count so that no share is 0. The score is the natural log of share here over share elsewhere:

$$\text{score}(w) = \ln \frac{(a_w + s) \, / \, (A + s V)}{(b_w + s) \, / \, (B + s V)}$$

**Write `stand_out(counts, shop, s, least, k)`.** `counts` is a 2-D whole-number array and `shop` a row number. Only words with $a_w \ge$ `least` may be chosen, but $A$, $B$ and $V$ are always taken over **all** words. Return two arrays: the numbers of the `k` words with the highest scores, best first, and their scores. If fewer than `k` words may be chosen, return them all.

Round the scores to 9 decimals before you compare them. With equal rounded scores the smaller word number comes first. Do not change the inputs.

The program around your function reads the cases and prints the results.
