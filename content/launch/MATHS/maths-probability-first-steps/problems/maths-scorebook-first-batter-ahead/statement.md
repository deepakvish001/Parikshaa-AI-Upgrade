`a` holds `n` old scores of Kabir and `b` holds `m` old scores of Meher. One score is picked from each, so all `n × m` pairs are **equally likely**. You are told that the two together made **at least `T` runs**.

**Knowing this, what is the chance that Kabir made strictly more runs than Meher?** This is a **conditional probability**: among only the pairs with total at least `T`, the fraction where Kabir's score is larger.

Write the function `aheadChance(T, a, b)` (in Python and C: `ahead_chance`). Return the fraction `p/q` in lowest terms.
