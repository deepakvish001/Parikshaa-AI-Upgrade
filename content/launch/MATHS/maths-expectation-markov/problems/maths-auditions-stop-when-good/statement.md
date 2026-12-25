A casting director needs one actor. In a box there are cards, one for each actor who may walk in. `w[i]` of the cards say that the actor's quality is `v[i]`. In every audition a card is drawn at random from the whole box and then **put back**, so every audition has the same chances.

Each audition costs `c` points. After an audition she either hires the actor who has just performed, which ends the search, or holds another audition. An actor who was sent away never comes back. Her gain is the quality of the hired actor minus `c` times the number of auditions held. She must hire someone, so there is at least one audition. She does not know the next card in advance.

**For each cost `c` in a list of `q` costs, find the largest expected (average) gain she can get** with the best rule for when to stop. Each cost is a separate search. The gain can be negative.

Print each answer exactly, as a fraction `num / den` in lowest terms with `den > 0`.

Write the function `bestGains(v, w, costs)` (in Python and C: `best_gains`) that returns one pair `(num, den)` for each cost.
