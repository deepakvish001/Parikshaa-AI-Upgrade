Two librarians look for notes that answer a question. The **word** librarian counts matching words: her scores run from 0 to a few hundred. The **sense** librarian judges the meaning: his scores lie between -1 and 1. The scores cannot be added, so only the **places** in their two lists are used.

- The word list holds only notes with a word score **above 0**. The sense list may hold any note.
- Each list is sorted by score, largest first; with equal scores the note with the smaller number comes first. Then each list is cut after its first `depth` notes.
- Places start at 1. A note at place $p$ of a list gets $\dfrac{w}{c + p}$ from that list, where $w$ is the weight of that list. A list that does not hold the note gives it nothing.

$$\text{joined} = \frac{w_{\text{word}}}{c + p_{\text{word}}} + \frac{w_{\text{sense}}}{c + p_{\text{sense}}}$$

The joined list holds every note that is in **at least one** of the two cut lists, even when its joined score is 0 because of a weight 0. **Round the joined scores to 12 decimals**, then sort them, largest first; with equal scores the smaller note number comes first. Keep the first `k` notes, or all if there are fewer.

**Write `one_list(word, sense, depth, c, weights, k)`.** `word` and `sense` are 1-D float arrays of length `n`; note `i` has the scores `word[i]` and `sense[i]`, counted from 0. `weights` is the pair of weights, word first. Return two arrays: the note numbers and their joined scores. Do not change the inputs.

The program around your function reads the cases and prints the results.
