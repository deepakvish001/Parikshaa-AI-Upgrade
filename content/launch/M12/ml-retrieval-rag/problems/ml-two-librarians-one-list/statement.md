Join a word search list and a meaning search list into one ranking, using only the **places** in the two lists (weighted reciprocal rank fusion).

**Write `one_list(word, sense, depth, c, weights, k)`.** `word` and `sense` are 1-D float arrays of length `n`; note `i` (from 0) has the scores `word[i]` and `sense[i]`. Word scores run from 0 to a few hundred, sense scores lie between -1 and 1. `weights` is the pair of weights, word first.

- The word list holds only notes with a word score **above 0**. The sense list may hold any note.
- Sort each list by score, largest first; equal scores: smaller note number first. Then keep only the first `depth` notes of each list.
- Places start at 1. A note at place $p$ of a list gets $\dfrac{w}{c + p}$ from it, where $w$ is that list's weight. A list without the note gives nothing.

$$\text{joined} = \frac{w_{\text{word}}}{c + p_{\text{word}}} + \frac{w_{\text{sense}}}{c + p_{\text{sense}}}$$

The joined list holds every note in **at least one** of the two cut lists, even if its joined score is 0 because of a weight 0. **Round joined scores to 12 decimals**, then sort, largest first; equal scores: smaller note number first. Keep the first `k`, or all if fewer.

**Return two arrays**: the note numbers and their joined scores. Do not change the inputs.
