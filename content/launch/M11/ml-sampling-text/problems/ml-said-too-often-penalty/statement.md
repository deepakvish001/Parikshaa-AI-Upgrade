**Repair `calm_scores(scores, said, push, often, once)`.** It should lower the score of every word already said, so a text generator repeats itself less. It runs without an error, but some words come up *more* often after they were said, and a word said many times ends with a score that does not fit the rules. On short games where every word is said once and all scores are positive, nothing looks wrong.

A word $w$ with score $s$ was said $c$ times so far, with $c \ge 1$.

**Step 1.** The word must become less likely by the factor `push`, which is at least 1. It is used **once**, no matter how often the word was said:

$$s' = \frac{s}{\text{push}} \text{ if } s > 0, \qquad s' = s \cdot \text{push} \text{ if } s \le 0$$

**Step 2.** The word pays `often` for each time it was said, and `once` a single time:

$$s'' = s' - \text{often} \cdot c - \text{once}$$

A word that was never said keeps its score.

`scores` is a 1-D float array, `said` a 1-D integer array with the numbers of the words said so far, in order; it may be empty. Return the new scores as a new array. Do not change `scores`. Your program must also be fast enough for long games.
