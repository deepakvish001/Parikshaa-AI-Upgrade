Design a cache of fixed size whose entries also expire after a set lifetime.

The app keeps scores for at most `capacity` matches. A score is good for `life` seconds only: a score saved at time `t` is **stale from time `t + life` on**.

Every method gets the current time `t`, and times never go back. **Before doing its work, each method removes all stale scores.**

- `save(t, match, score)`: store the score of this match. If the match is stored, its score changes and its life starts again from `t`. If it is not stored and the app already holds `capacity` scores, first remove the one **unused for the longest time**.
- `read(t, match)`: return the score of the match, or `-1` if it is not stored.
- `alive(t)`: return how many scores are stored.

A score is **used** when it is saved and when `read` finds it. Reading does not make its life longer.

**Write the class `LiveScores`** with the constructor `LiveScores(capacity, life)` and these three methods, each in O(1) time on average over all operations. Python uses the same names (C: `scores_new`, `scores_save`, `scores_read`, `scores_alive`).
