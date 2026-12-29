**For each cost `c` in a list of `q` costs, find the largest expected (average) gain** you can get with the best rule for when to stop.

- In every audition a card is drawn at random from a box and then **put back**. `w[i]` of the cards say the actor's quality is `v[i]`.
- Each audition costs `c` points. After it you either hire this actor, which ends the search, or hold another audition. An actor sent away never comes back.
- The gain is the hired actor's quality minus `c` times the number of auditions held.
- You must hire someone, so there is at least one audition. You do not know the next card in advance.
- Each cost is a separate search. The gain can be negative.

Print each answer exactly, as a fraction `num / den` in lowest terms with `den > 0`.

Write the function `bestGains(v, w, costs)` (in Python and C: `best_gains`) that returns one pair `(num, den)` for each cost.
