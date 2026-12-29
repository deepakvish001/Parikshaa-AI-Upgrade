**For every news `i`, find the number of the first chat after which at least `k` coolies know it.**

- There are `n` coolies. At the start, coolie `i` alone knows news `i`.
- Then `m` chats happen, one after another. In chat `j`, coolies `a[j]` and `b[j]` tell each other **everything they know at that moment**.
- The coolie who started the news counts too. Chats are numbered from `1`.
- If `k = 1`, the answer is `0`, because one coolie knows it before any chat.
- If it never happens, the answer is `-1`.

Write the function `enoughAt(n, k, a, b)` (in Python and C: `enough_at`) that returns the `n` answers for news `1` to `n`.
