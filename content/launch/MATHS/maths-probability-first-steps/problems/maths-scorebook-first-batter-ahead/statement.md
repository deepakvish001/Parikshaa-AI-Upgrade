Kabir and Meher open the batting for their hostel. The scorebook has `n` old scores of Kabir in `a` and `m` old scores of Meher in `b`. For a new match, one score of Kabir and one score of Meher are picked, each from their own list, so all `n × m` pairs are **equally likely**.

A friend who saw the scoreboard tells you one thing: the two together made **at least `T` runs**.

**Knowing this, what is the chance that Kabir made strictly more runs than Meher?** This is a **conditional probability**: among only the pairs with total at least `T`, the fraction of pairs where Kabir's score is larger.

Write the function `aheadChance(T, a, b)` (in Python and C: `ahead_chance`). Return the fraction `p/q` in lowest terms.
