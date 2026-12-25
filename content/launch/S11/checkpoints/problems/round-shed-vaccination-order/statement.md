A field vet has to vaccinate `n` cows. They stand in a round shed: cow `i` is between cow `i - 1` and cow `i + 1`, and cow `n` stands next to cow `1`. The vet vaccinates them one at a time, **in any order she likes**.

Cow `i` normally takes `t_i` minutes. A cow gets nervous when a neighbour has already had the needle:

- if its left neighbour (cow `i - 1`) is already done, cow `i` needs `l_i` more minutes;
- if its right neighbour (cow `i + 1`) is already done, cow `i` needs `r_i` more minutes.

Both extras are added if both neighbours are done. For cow `1` the left neighbour is cow `n`, and for cow `n` the right neighbour is cow `1`.

**Find the smallest total number of minutes needed to vaccinate all the cows.**

Write the function `leastMinutes(t, l, r)` (in Python and C: `least_minutes`).
