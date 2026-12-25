A phone widget has `k` photo frames. Photos `1, 2, 3, ...` arrive one by one. The first `k` photos go into the frames `1` to `k`.

For every later photo `i`, the phone has a random number `r_i`. Let `p = r_i % i + 1`. If `p ≤ k`, photo `i` replaces the photo in frame `p`. Otherwise photo `i` is not shown.

Later the user asks questions `t f`: **right after photo `t` arrived, which photo was in frame `f`?** If frame `f` was still empty then, the answer is `0`.

Write the function `framePhotos(n, k, draws, queries)` (in Python and C: `frame_photos`) that returns the answers.
