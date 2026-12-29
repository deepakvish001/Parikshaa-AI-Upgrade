**Print a playlist of `n` song numbers as it looks after `k` hours.**

Every hour the song in the last slot moves to the first slot, and every other song moves one slot later.

`k` can be much bigger than `n`, so moving hour by hour is too slow. After `n` hours the playlist is back where it started.

Write the function `rotateRight(a, k)`. It gets the array `a` and the number `k`, and returns a **new array** with the playlist after `k` hours. Do not change `a`. The surrounding program prints the returned array on one line with single spaces.

If `k` is 0, nothing changes. The same song can appear more than once; it moves like any other.
