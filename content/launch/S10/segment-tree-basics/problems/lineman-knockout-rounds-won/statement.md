An electricity board holds a knockout contest for its `n` linemen, where `n` is a power of 2. They stand in places `1` to `n`, and each has a score.

In round 1, place 1 meets place 2, place 3 meets place 4, and so on. In every match the higher score goes on. **If the scores are equal, the lineman from the left side goes on.** The winners keep their order, and the next round is played the same way until one lineman is left.

Scores change during the year. You get `q` events, in order:

- `1 p x`: the score of place `p` becomes `x`.
- `2 p 0`: if the contest were held now, **how many matches would the lineman at place `p` win?**

No match changes any score. Write the function `roundsWon(score, events)` (in Python and C: `rounds_won`) that returns the answers of the type 2 events.
