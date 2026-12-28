A board game runs on random numbers from 0 to 1, $d$ of them for one round. The function `game` turns the $d$ numbers of a round into a score. We want the average score, and every call for a round costs time.

A player has an idea: after each round, play its **mirror** round, where every number $u$ is replaced by $1 - u$. These numbers are just as random. If the first round was lucky, the mirror may be unlucky, and the two together are close to the middle.

Is it worth it? Compare two ways that both cost $2m$ rounds:

- **Mirror.** Take $m$ rounds and the mirror of each. For round $i$ with numbers $u_i$ (all $d$ of them), the pair gives one value

$$y_i = \frac{\text{game}(u_i) + \text{game}(1 - u_i)}{2}$$

- **Plain.** Take $2m$ rounds, each with fresh numbers of its own, and use each score as it is.

The guess is the mean of the values. Its standard error is $s / \sqrt{N}$, where $N$ is the number of values that are **independent** of each other and $s$ is their spread, with $N - 1$ under the root:

$$s = \sqrt{\frac{1}{N - 1} \sum_{i=1}^{N} (y_i - \bar{y})^2}$$

A round and its mirror depend on each other, so one pair counts as **one** value: $N = m$ for the mirror way and $N = 2m$ for the plain way.

**Write `mirror_and_plain(game, u, v)`.** `game` takes an array of shape `(rounds, d)` and returns the 1-D array of the scores. `u` has shape `(m, d)`, for the mirror way; `v` has shape `(2m, d)`, for the plain way. Return four numbers: the mirror guess, its standard error, the plain guess, its standard error. Do not change the inputs.

The program around your function reads the cases, makes `game` and prints the results.
