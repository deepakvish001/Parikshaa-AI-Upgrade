In a word game a language model gives every word of its list a score, and the player says the word with the highest score. The words are numbered `0` to `n-1`.

Before the pick, the game master may change things in two ways:

- A **nudge** adds a number to the score of one word. The number may be negative. If the same word is nudged several times, **all** its nudges are added.
- A **banned** word can never be said, however high its score or its nudges are.

**Write `nudged_pick(scores, ids, values, banned)`.** `scores` is a 1-D float array. `ids` and `values` are 1-D arrays of the same length: word `ids[j]` gets the nudge `values[j]`. `banned` is a 1-D integer array of word numbers and may name a word twice. `ids` and `banned` may be empty.

Return the number of the word that is said and its score after the nudges. If several words share the highest score, return the **smallest** number. If every word is banned, return `-1` and `0.0`.
