A metro line in Hyderabad has `n` stations in a row. A cleaning team washes the platforms. At minute `0` all platforms have just been washed.

For each station the office keeps a **record**: the longest time, in minutes, that the platform has ever gone without a wash. For station `i` the record from the years before minute `0` is `d_i`, one digit from `0` to `9`.

There are `q` events, in the order of time:

- `1 t l r`: at minute `t`, the platforms of all stations from `l` to `r` are washed.
- `2 t l r`: a question at minute `t` about the stations `l` to `r`.

The record of a station at minute `t` is the largest of these:

- `d_i`,
- every pause between two washes that follow each other (the wash at minute `0` counts as the first one),
- the pause that is still running: the time from the last wash up to minute `t`.

So a record may be growing at the moment when a question is asked, minute by minute, without any event.

**For each question, find the sum of the records of the stations `l` to `r` at minute `t`.**

Write the function `drySpells(old, events)` (in Python and C: `dry_spells`) that returns the answers in the order of the questions.
