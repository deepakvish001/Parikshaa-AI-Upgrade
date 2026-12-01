The district selectors in Nagpur want a batter they can trust. Ruchi has played `n` matches in a row, and in match `i` she scored `s[i]` runs. The selectors do not care about one big hundred. They look at a **stretch** of exactly `k` matches in a row, and they call the lowest score in it the **floor** of that stretch. A high floor means she never failed badly in those matches.

**Find the stretch of `k` matches with the highest floor. Print that floor and the number of the first match of the stretch.**

Matches are numbered from 1. If several stretches share the highest floor, print the **earliest** one, the one whose first match has the smallest number.

Write the function `windowMins(s, k)`. It returns a list with the floor of every stretch of `k` matches, from left to right: the stretch starting at match 1, then at match 2, and so on. Then pick the answer from that list. In Python and C the name is `window_mins`.
