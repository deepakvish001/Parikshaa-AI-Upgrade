Someone types "paneer pepper gravy" into a recipe book. The best recipe is not the longest one, and the word "salt", which is in every recipe, should hardly matter. So every recipe becomes a row of weights, and the search looks for the row that points in the same **direction** as the question.

`recipes[d, w]` says how often word $w$ stands in recipe $d$. With $N$ recipes, of which $n_w$ hold word $w$ at least once, a word gets the **rarity**

$$r_w = \ln \frac{N + 1}{n_w + 0.5}$$

and a text where the word stands $c$ times gets the weight $\ln(1 + c) \cdot r_w$ for it. All logs are natural. The questions get weights in the same way, with the **same** $r_w$: questions are not counted in $N$ or $n_w$. A word that is in no recipe has $n_w = 0$.

The match of a question $q$ and a recipe $x$, both as rows of weights, is the cosine of the angle between them:

$$\cos(q, x) = \frac{\sum_w q_w x_w}{\|q\| \cdot \|x\|}$$

where $\|x\|$ is the root of the sum of the squares. If one of the two rows is all zeros, the match is 0.

**Write `search_book(recipes, questions, k)`.** `recipes` has shape $(N, V)$ and `questions` shape $(Q, V)$, both with whole-number counts. Let $m$ be the smaller of `k` and $N$. Return two arrays of shape $(Q, m)$: for each question the recipe numbers with the highest matches, best first, and the matches. Round the matches to 9 decimals before you compare them; if they are equal then, the smaller recipe number comes first. Do not change the inputs.

The program around your function reads the cases and prints the results.
