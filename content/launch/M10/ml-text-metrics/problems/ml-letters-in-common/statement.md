Students type Hindi song lines in English letters. One writes `dhire`, another `dheere`: no word is equal, but most of the letters are. So we compare small pieces of letters, not words.

There is one **true** line and `k` **tries**. First take **all spaces out** of every line, so a piece may run over the border of two words. A **piece of order** $n$ is $n$ letters that stand next to each other; a line of $L$ letters has $L - n + 1$ of them when $n \le L$.

For one try and each order $n$ from 1 to `top`:

- If the true line or the try has fewer than $n$ letters, this order is **left out** for this try.
- Else let $c_n$ be the number of common pieces: a piece that is $x$ times in one line and $y$ times in the other counts $\min(x, y)$ times. Then $P_n$ is $c_n$ divided by the number of pieces in the try, and $R_n$ is $c_n$ divided by the number of pieces in the true line.

Let $K$ be the set of orders that are kept. Take the means first, and join them once with the given $\beta$:

$$P = \frac{1}{|K|} \sum_{n \in K} P_n, \quad R = \frac{1}{|K|} \sum_{n \in K} R_n, \quad F = \frac{(1 + \beta^2) \cdot P \cdot R}{\beta^2 \cdot P + R}$$

If $P = R = 0$, or if no order is kept because the try is empty, then $F = 0$.

**Write `spelling_scores(truth, tries, top, beta)`.** `truth` is a string and `tries` a list of strings, all with their spaces still in. Return the $F$ of every try, in order.
