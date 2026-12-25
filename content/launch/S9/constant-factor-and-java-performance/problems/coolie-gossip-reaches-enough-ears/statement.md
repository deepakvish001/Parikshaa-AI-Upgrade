There are `n` coolies at a junction. In the morning, coolie `i` has one piece of news that only he knows: news `i`.

Then `m` chats happen, one after another. In chat `j`, coolies `a[j]` and `b[j]` tell each other **everything they know at that moment**. After the chat both know all the news that either of them knew.

**For every news `i`, find the number of the first chat after which at least `k` coolies know it.** The coolie who started the news counts too. Chats are numbered from `1`. If `k = 1`, the answer is `0`, because one coolie knows it before any chat. If it never happens, the answer is `-1`.

Write the function `enoughAt(n, k, a, b)` (in Python and C: `enough_at`) that returns the `n` answers for news `1` to `n`.
