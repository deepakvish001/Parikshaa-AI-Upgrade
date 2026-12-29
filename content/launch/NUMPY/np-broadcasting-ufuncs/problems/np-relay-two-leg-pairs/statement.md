**Write `relay_pair(first, second, mark)`.** `first` and `second` are `int64` arrays of length `n`: runner `i` needs `first[i]` milliseconds on the first leg and `second[i]` on the second. A team is an ordered pair: runner `i` for the first leg and **a different** runner `j` for the second, with time `first[i] + second[j]`. `mark` is an integer. Return four integers `(best, i, j, good)`:

- `best`: the smallest team time;
- `i`, `j`: a team with that time (numbered from `0`); on a tie take the smallest `i`, then the smallest `j`;
- `good`: the number of teams whose time is at most `mark`.

Do not change the arrays. The program reads many squads, calls your function and prints the tuple.
