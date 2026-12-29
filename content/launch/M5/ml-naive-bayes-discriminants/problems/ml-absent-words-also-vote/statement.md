Sort SMS into folders with a Bernoulli Naive Bayes model, where an **absent** word counts too. Each SMS is noted as `1` (present) or `0` (absent) for every word of a fixed list.

Let $n_c$ be the number of training SMS in folder $c$, $n$ the number of all training SMS, $m_{c,w}$ the number in folder $c$ that have word $w$, and $\alpha$ a small smoothing number:

$$p_{c,w} = \frac{m_{c,w} + \alpha}{n_c + 2\alpha}$$

The score of folder $c$ for a new SMS adds one term for each word $w$ of the list:

$$s_c = \log \frac{n_c}{n} + \sum_{w} \text{term}_{c,w}$$

The term is $\log p_{c,w}$ when the word is present and $\log(1 - p_{c,w})$ when absent. All logs are natural.

**Write `score_messages(X, y, K, alpha, Q)`.** `X` is the training table of shape `(n, V)`, `y` holds the `n` folder numbers from `0` to `K - 1`, `Q` holds the new SMS, shape `(m, V)`. **Return the scores**, shape `(m, K)`, **and the `m` chosen folders**. The largest score wins; scores within `0.000000001` of the largest count as equal, and then the **smallest** folder number wins. Every folder has at least one training SMS.
