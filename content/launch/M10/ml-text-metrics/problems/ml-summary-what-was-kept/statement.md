A village radio makes a short line out of each long bulletin. For every bulletin we have a short line written by a person (the **reference**) and one written by a tool (the **summary**). How much of the reference did the tool keep?

We look at each pair of texts in two ways.

- **Runs.** A run is `n` words that stand next to each other. Let $a$ be the number of runs in the reference and $b$ the number in the summary, repeats included. A run that is $x$ times in one text and $y$ times in the other gives $\min(x, y)$ common runs; let $c$ be the sum of these over the different runs.
- **Order.** Now $a$ and $b$ are the numbers of words, and $c$ is the length of the longest list of words that can be read from left to right in **both** texts, where words in between may be skipped.

Each way gives three numbers, the recall $R$, the precision $P$ and their joint score $F$. Here $\beta$ is given and says how much more the recall matters:

$$R = \frac{c}{a}, \quad P = \frac{c}{b}, \quad F = \frac{(1 + \beta^2) \cdot P \cdot R}{\beta^2 \cdot P + R}$$

If $c = 0$, all three are 0, also when $a$ or $b$ is 0.

**Write `summary_scores(refs, summaries, n, beta)`.** Both are lists of `s` texts, and a text is a list of words; a summary may be empty. Work out the six numbers for every pair on its own, then return the **mean of each number over the pairs**, in this order: $R, P, F$ for runs, then $R, P, F$ for order. So the returned $F$ is the mean of the $F$ values.
