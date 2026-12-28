A phone sorts SMS into folders. For each SMS it only notes which words of a fixed list are present: `1` for present, `0` for absent. A word that is **absent** also tells something: an offer without the word "win" is a little less likely to be an offer.

Let $n_c$ be the number of training SMS in folder $c$, $n$ the number of all training SMS, and $m_{c,w}$ the number of SMS in folder $c$ that have word $w$. First find the chance that an SMS of folder $c$ has word $w$, where $\alpha$ is a small number that keeps every chance away from 0 and 1:

$$p_{c,w} = \frac{m_{c,w} + \alpha}{n_c + 2\alpha}$$

The score of folder $c$ for a new SMS adds one term for each word $w$ of the list:

$$s_c = \log \frac{n_c}{n} + \sum_{w} \text{term}_{c,w}$$

The term is $\log p_{c,w}$ when the word is present and $\log(1 - p_{c,w})$ when it is absent. All logs are natural.

**Write `score_messages(X, y, K, alpha, Q)`.** `X` is the training table with shape `(n, V)`, `y` holds the `n` folder numbers from `0` to `K - 1`, and `Q` holds the new SMS with shape `(m, V)`. Return the scores with shape `(m, K)` and the `m` chosen folders. The folder with the largest score is chosen; scores within `0.000000001` of the largest count as equal, and then the **smallest** folder number wins. Every folder has at least one training SMS.

The program around your function reads the cases and prints the results.
