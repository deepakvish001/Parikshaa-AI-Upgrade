New interview, and this one is about a phone keyboard that writes by itself. A model has given every word of its small dictionary a score. Now we must pick one word, and to make the pick easy to check I will hand you the lucky number `u` myself, so you need no random generator.

The rules, in this order:

1. Keep only the `k` words with the largest scores. If scores are equal at the cut, keep the smaller word numbers.
2. Turn the kept scores $z_i$ into chances with the temperature $T$:

$$p_i = \frac{\exp(z_i / T)}{\sum_j \exp(z_j / T)}$$

The sum runs over the kept words only.
3. Walk through the kept words in **rising word number** and add up their chances. The first word at which the running sum is **greater than** `u` is the answer.

If `T` is `0`, skip all of this: the answer is the word with the largest score (the smallest number if several have it), with chance 1.

**Write `next_word(scores, temperature, k, u)`.** `scores` is a 1-D float array. Return the word number and its chance $p_i$. Scores can be as large as 2000, so be careful with $\exp$. Do not change the input.

The program around your function reads the cases and prints the results.
