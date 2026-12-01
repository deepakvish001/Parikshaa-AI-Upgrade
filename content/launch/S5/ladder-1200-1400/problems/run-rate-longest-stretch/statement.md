The Holkar cricket club in Indore has many teams, from under-12 to the seniors, and every Sunday all of them play. Coach Mishra adds up all the runs the club scores that day. Over a season of `n` match days, the totals are `r[0], r[1], ..., r[n - 1]`.

The club's sponsor has set a **target run rate**: on average, the club should score at least `T` runs per match day. Coach Mishra wants to put the best part of the season in his report: a **stretch** of match days **next to each other** whose average is at least the target.

A stretch from day `i` to day `j` has an average of `(r[i] + ... + r[j]) / (j - i + 1)`. An average **exactly** equal to `T` is good enough.

**Print the length of the longest stretch whose average is at least `T`.** If even no single day reaches `T`, print `0`.

For example, with `T = 4` and the totals `3 1 6 2 1 5`, the stretch `6 2` has an average of 4, and no longer stretch reaches 4, so the answer is `2`. The stretch `5` alone also reaches 4, but it is shorter.

Write the function `longestStretch(r, T)`, which returns the length. In Python and C the name is `longest_stretch`. A season can have `100000` match days, so checking every stretch, about `5 · 10^9` of them, is too slow.
