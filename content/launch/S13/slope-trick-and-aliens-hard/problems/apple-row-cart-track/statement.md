`n` apple trees stand in one long row near Shimla. Tree `i` carries `a[i]` kg of apples.

The owner hires exactly `k` picking gangs. The row is cut into `k` stretches, one for each gang. A stretch is one or more neighbouring trees, and every tree is in exactly one stretch. A gang that picks `x` kg in total asks for `x · x` rupees.

A cart track must also be made. It crosses the row at one gap: gap `i` is between tree `i` and tree `i + 1`. No gang may work on both sides of the track, so one stretch must end at tree `i`, and the next one must begin at tree `i + 1`.

The place of the track is not decided yet. **For every gap `i` from `1` to `n - 1`, find the least total number of rupees that the `k` gangs ask for when the track is at gap `i`.** The gaps are separate questions: there is only one track each time.

Write the function `trackCosts(n, k, a)` (in Python and C: `track_costs`) that gives the `n - 1` answers in the order of the gaps.
