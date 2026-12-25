`n` students eat in a college canteen, numbered `1` to `n`. There are `m` friendships. A friendship works both ways.

One day **one student** started a piece of news at minute `0`. In every following minute, everyone who had the news told all their friends. So a student first hears it at the minute equal to the fewest friendships between him and the starter.

The next day `k` students remember the exact minute at which they **first** heard the news: student `s_j` says minute `d_j`. All of them are telling the truth.

**Find every student who could have started the news.**

Write the function `possibleStarters(n, k, a, b, who, minute)` (in Python and C: `possible_starters`) that returns their numbers in increasing order. Friendship `i` joins `a[i]` and `b[i]`; student `who[j]` first heard at `minute[j]`.
