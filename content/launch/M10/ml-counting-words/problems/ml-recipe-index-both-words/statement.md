Answer "these words but not that one" queries with an inverted index, and count the work.

The index keeps for every word a rising list of the recipes holding it, **each once**.

A question has **needed** words and at most one **banned** word:

1. Take the different needed words. Order them by list length, shortest first (tie: smaller word number).
2. Start with the first word's list. For each next word, look up every remaining recipe in that list and keep only those there. **Each recipe looked up costs one look.**
3. At the end drop recipes holding the banned word (no looks).

**Write `search_recipes(recipes, n_words, questions)`.** `recipes[d]` is a 1-D array of word numbers (0 to `n_words - 1`), may be empty. `questions` is a list of `(need, ban)`: a 1-D array with at least one word number, and a word number or `-1` for no ban. Return one `(found, looks)` per question: recipe numbers rising, and the number of looks.
