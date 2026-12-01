The player runs the dry-run program. A tiny table has 7 buckets, and the keys 7, 14, 21, 28 and 35 are all multiples of 7. First the plain hash puts each key into bucket `k % 7`; then splitmix64 puts each key into bucket `mix(k) % 7`. For each new key, the program counts how many keys it is compared with: the keys already in its bucket.

| round | key | bucket | compared |
|---|---|---|---|
| plain | 7, 14, 21, 28, 35 | 0 each time | 0, 1, 2, 3, 4 |
| plain total | | sizes 5 0 0 0 0 0 0 | 10 |
| mixed | 7, 14, 21, 28, 35 | 2, 5, 2, 4, 6 | 0, 0, 1, 0, 0 |
| mixed total | | sizes 0 0 2 0 1 1 1 | 1 |

3 things to see:

- **The plain round grows like a staircase.** The i-th key is compared with i − 1 keys, so n keys cost 0 + 1 + ... + (n − 1) = n(n − 1)/2 compares. For 5 keys that is 10; for 10^5 keys it is about 5 · 10^9.
- **Mixing does not promise 0 collisions.** 7 and 21 still share bucket 2. Random-looking hashes give a few small clashes, about what chance gives. What they take away is the planned clash that puts everything in 1 bucket.
- **The seed is fixed here, at 0, so the picture repeats.** Real code reads it from the clock, and then a different run puts the keys into different buckets.

In the player, the cells are the 7 bucket sizes, and the bright cell is the bucket that the current key falls into. Before you press play, say which bucket 14 falls into in the plain round, and how many keys it is compared with.
