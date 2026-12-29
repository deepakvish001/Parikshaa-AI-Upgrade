**Count the unordered pairs of different harbours that can talk.**

- `n` harbours are joined by `n - 1` channels, so there is exactly one way along the water between any two.
- Channel `j` joins harbours `u` and `v` and is `len` kilometres long.
- The radio of harbour `i` reaches every harbour at distance at most `r[i]` along the channels.
- Two harbours can **talk** only if **each** of them reaches the other.

Write the function `talkingPairs(n, r, channels)` (in Python and C: `talking_pairs`) that returns this count.
