On a film set, `reel[i]` is the brightness of frame `i`. The editor wants to work on frames `l` to `r` (numbered from 1, both included), and the director wants a backup of the same frames as they were before.

**Write the function `open_window(reel, l, r)`** that returns two 1-D arrays `(window, backup)`, each holding frames `l` to `r`:

- `window` must be connected to `reel`: a change made in `window` must appear in `reel`;
- `backup` must be independent: no later change to `reel` or `window` may reach it.

`reel` has dtype `int64`. Your function must not change any value. After the call, the program adds `d` to every element of `window`, then prints `reel` and `backup`.
