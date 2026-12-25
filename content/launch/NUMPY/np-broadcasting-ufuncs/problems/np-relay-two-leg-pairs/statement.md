A school has `n` runners for a two-leg relay. Runner `i` needs `first[i]` milliseconds when running the first leg and `second[i]` milliseconds when running the second leg. A team is an ordered pair: one runner `i` for the first leg and **a different** runner `j` for the second. Its time is `first[i] + second[j]`.

**Write `relay_pair(first, second, mark)`.** `first` and `second` are `int64` arrays of length `n`, `mark` is an integer. Return a tuple of four integers `(best, i, j, good)`:

- `best`: the smallest team time;
- `i`, `j`: a team with that time (runners are numbered from `0`); on a tie take the smallest `i`, then the smallest `j`;
- `good`: the number of teams whose time is at most `mark`.

Do not change the arrays. The program reads many squads, calls your function and prints the tuple.
