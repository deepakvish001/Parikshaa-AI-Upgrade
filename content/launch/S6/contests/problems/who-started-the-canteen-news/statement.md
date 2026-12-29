**Find every student who could have started a piece of news.**

- There are `n` students, numbered `1` to `n`, and `m` two-way friendships.
- **One student** started the news at minute `0`. In every following minute, everyone who had it told all their friends. So a student first hears it at the minute equal to the fewest friendships between them and the starter.
- `k` students remember when they **first** heard it: student `s_j` says minute `d_j`. All tell the truth.

Write `possibleStarters(n, k, a, b, who, minute)` (in Python and C: `possible_starters`) that returns their numbers in increasing order. Friendship `i` joins `a[i]` and `b[i]`; student `who[j]` first heard at `minute[j]`.
