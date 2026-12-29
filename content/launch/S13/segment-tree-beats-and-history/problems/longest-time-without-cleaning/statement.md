**For each question, find the sum of the records of stations `l` to `r` at minute `t`.** `n` stations stand in a row. At minute `0` all platforms have just been washed. Station `i` has an old record `d_i`, one digit `0` to `9`.

There are `q` events in time order:

- `1 t l r`: at minute `t` the platforms `l` to `r` are washed.
- `2 t l r`: a question at minute `t`.

A record at minute `t` is the largest of:

- `d_i`;
- every pause between consecutive washes (the wash at minute `0` counts);
- the running pause, from the last wash to `t`.

So a record can be growing without any event.

Write `drySpells(old, events)` (in Python and C: `dry_spells`) that returns the answers in order.
