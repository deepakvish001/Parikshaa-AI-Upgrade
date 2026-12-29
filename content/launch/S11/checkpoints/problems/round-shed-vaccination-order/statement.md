Find the smallest total number of minutes needed to vaccinate `n` cows in any order you like.

- The cows stand in a round shed: cow `i` is between cow `i - 1` and cow `i + 1`, and cow `n` is next to cow `1`.
- They are vaccinated one at a time. Cow `i` normally takes `t_i` minutes.
- If its left neighbour (cow `i - 1`) is already done, cow `i` needs `l_i` more minutes.
- If its right neighbour (cow `i + 1`) is already done, it needs `r_i` more minutes.
- Both extras are added if both neighbours are done.

For cow `1` the left neighbour is cow `n`, and for cow `n` the right neighbour is cow `1`.

Write the function `leastMinutes(t, l, r)` (in Python and C: `least_minutes`). **Return the smallest total.**
