In a word game a player who repeats himself is boring. So the program lowers the score of every word that was already said, in **two steps**. A word $w$ with score $s$ was said $c$ times so far, with $c \ge 1$.

**Step 1.** The word must become less likely by the factor `push`, which is at least 1. It is used **once**, no matter how often the word was said:

$$s' = \frac{s}{\text{push}} \text{ if } s > 0, \qquad s' = s \cdot \text{push} \text{ if } s \le 0$$

**Step 2.** The word pays `often` for each time it was said, and `once` a single time:

$$s'' = s' - \text{often} \cdot c - \text{once}$$

A word that was never said keeps its score.

**The program in the editor is meant to do this, but it is broken.** It runs without an error. The players report two things: some words come up *more* often after they were said, and a word that was said many times ends with a score that does not fit the rules at all. On short games where every word is said once and all scores are positive, nobody noticed anything.

**Repair `calm_scores(scores, said, push, often, once)`.** `scores` is a 1-D float array, `said` a 1-D integer array with the numbers of the words said so far, in order; it may be empty. Return the new scores as a new array. Do not change `scores`. Your program must also be fast enough for long games.
