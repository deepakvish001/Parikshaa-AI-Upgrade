Find the words said **more often** in one shop's reviews than in all the others.

`counts[i, w]` counts word $w$ in shop $i$'s reviews. For the chosen shop, $a_w$ is its count of word $w$ and $A$ their sum; $b_w$ is the count in all **other** shops together and $B$ their sum. $V$ is the number of columns, and $s > 0$ is added to every count.

$$\text{score}(w) = \ln \frac{(a_w + s) \, / \, (A + s V)}{(b_w + s) \, / \, (B + s V)}$$

**Write `stand_out(counts, shop, s, least, k)`.** `counts` is a 2-D whole-number array and `shop` a row number. Only words with $a_w \ge$ `least` may be chosen, but $A$, $B$, $V$ use **all** words. Return two arrays: the numbers of the `k` highest-scoring words, best first, and their scores (all of them if fewer than `k` qualify). Round scores to 9 decimals before comparing; ties go to the smaller word number. Do not change the inputs.
