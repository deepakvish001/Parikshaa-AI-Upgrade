A story writing program gives each of `n` words a score. A knob called **temperature** $T$ turns the scores into chances: a small $T$ makes the program careful, a large $T$ makes it bold.

For $T > 0$ the chance of word $i$ is

$$p_i = \frac{\exp(s_i / T)}{\sum_{j} \exp(s_j / T)}$$

where $s_i$ is the score of word $i$ and the sum goes over all words.

For $T = 0$ only the words with the **highest** score have a chance. If several words share the highest score, they share the chance **equally**, and all other words get 0.

**Write `word_chances(scores, temps)`.** `scores` is a 1-D float array of length `n`, `temps` a 1-D float array of length `k`. Return an array of shape `(k, n)`: row `r` holds the chances of all words at temperature `temps[r]`. Scores can be very large, positive or negative; the answer must still be right.
