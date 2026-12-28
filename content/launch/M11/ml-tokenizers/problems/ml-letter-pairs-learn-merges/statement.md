A letter sorting office wants its own small vocabulary. It starts from single symbols and lets the text decide which neighbours deserve one shared **token** (a piece with a number of its own).

It has a list of words. Word $i$ is a row of symbols, whole numbers from 0 to 255, and it was seen `weights[i]` times. Repeat up to `k` times:

1. For every pair of neighbours $(a, b)$ inside a word, find its **count**: every place where $a$ stands directly before $b$ adds the weight of that word. Places may overlap: in `7 7 7` the pair $(7, 7)$ has two places. No pair crosses from one word to the next.
2. Take the pair with the largest count. On a tie take the smaller $a$, and then the smaller $b$.
3. Give it the next free number: 256 for the first join, then 257, 258 and so on. In every word go from left to right and replace the pair by the new number. A symbol that has just been used cannot be used again, so `7 7 7` becomes `256 7`.

Stop early when no word has two tokens left.

**Write `learn_joins(words, weights, k)`.** `words` is a list of 1-D `int64` arrays of different lengths and `weights` is an `int64` array with one number per word. Return two things: an integer array of shape `(r, 3)` with one row `a, b, count` for each join in the order it was made (the count is the one found in step 1), and the number of tokens the whole text has at the end, each word counted with its weight. If no join is possible the array has shape `(0, 3)`. Do not change the inputs.

The program around your function reads the cases and prints the results.
