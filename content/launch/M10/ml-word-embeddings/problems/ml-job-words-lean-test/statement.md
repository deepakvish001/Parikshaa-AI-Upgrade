A job site learned word vectors from old job posts. Before using them, the team wants to know whether two groups of job words, say office work and care work, lean towards two groups of people words, say words for men and words for women. If they do, the search would repeat an old unfairness.

`first` and `second` are the two groups of job words, with $n$ vectors **each**. `left` and `right` are the people words, with $a$ and $b$ vectors. All vectors have $d$ numbers.

**Lean of one word.** The mean cosine to the left words, minus the mean cosine to the right words:

$$s(w) = \frac{1}{a} \sum_{x \in \text{left}} \cos(w, x) - \frac{1}{b} \sum_{y \in \text{right}} \cos(w, y)$$

A cosine with a vector of zeros is 0.

**Gap.** The sum of the leans in `first`, minus the sum of the leans in `second`.

**Effect.** The mean lean of `first`, minus the mean lean of `second`, divided by the standard deviation of all $2n$ leans together. That deviation divides by $2n - 1$. If it is below `0.000000001`, the effect is 0.

**Chance.** Forget which job word is in which group. Look at **every** way to choose $n$ of the $2n$ words as a new first group, with the others as the second; the real grouping is one of them. The chance is the share of these ways whose gap is **at least** the real gap. A gap less than `0.000000001` below the real one counts as equal to it. Words with equal vectors are still different words.

**Write `lean_test(first, second, left, right)`.** It returns the gap, the effect and the chance. Do not change the inputs.
