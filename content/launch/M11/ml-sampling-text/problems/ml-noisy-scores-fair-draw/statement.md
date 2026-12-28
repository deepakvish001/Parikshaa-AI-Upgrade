In a word game each round needs `k` **different** words, drawn by luck but with good words more often. The host has a trick: shake every score by a random amount, then simply take the highest ones. If the shaking is of the right kind, the first word of a round comes out exactly as often as its softmax chance says.

For a word with score $s_i$ and a random number $u_i$ with $0 \le u_i < 1$, the shaken score is

$$v_i = s_i - \ln(-\ln u_i)$$

Here $\ln$ is the natural logarithm. For $u_i = 0$ the shaken score is $-\infty$: the word comes after all words with $u_i > 0$.

A round takes the `k` words with the highest $v_i$, the highest first. Among equal shaken scores the smaller id comes first; this also holds among the words at $-\infty$.

To see if the draw is fair, compare for each word the **share of rounds** in which it came first with its softmax chance $\exp(s_i) / \sum_j \exp(s_j)$. The **gap** is the largest absolute difference over all words.

**Write `noisy_draws(scores, u, k)`.** `scores` has shape `(n,)`, `u` has shape `(d, n)` with one row for each round. Return an integer array of shape `(d, k)` with the drawn ids (ids start at 0), and the gap. Do not change the inputs.

The program around your function reads the cases and prints the results.
