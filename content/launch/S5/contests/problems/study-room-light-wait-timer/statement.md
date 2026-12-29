Find the smallest delay `k` so that an automatic light switches on at most `m` times.

The light switches **on** when someone enters while it is off. After the room empties it stays on for `k` more minutes, then goes off. If someone enters within those `k` minutes, even at the very last one, it stays on.

There are `n` visits; visit `i` is in the room from minute `s[i]` to minute `e[i]`. A visit starting at the same minute another ends does not leave the room empty.

**Return the smallest whole number `k ≥ 0` so that the light is switched on at most `m` times.**

Write the function `smallestWait(n, m, s, e)` (in Python and C: `smallest_wait`).
