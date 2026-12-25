# Args: seed n k d mode m. Prints one test: "n k d", then the n song ids a[1..n].
# d = 0 means: choose the distinct count that most windows have (so the answer is large);
# d = -1 means: the distinct count of the first window; d = -2 means: 1 more than the largest
# distinct count of any window, capped at k (often the answer is 0).
# Size note: the stated limits are n <= 2 * 10^5 and ids up to 10^9, but 2 * 10^5 ids of 10 digits
# would be about 2.2 MB, far over the 900 KB input cap. So the tests with n near 2 * 10^5 use ids of
# at most 3 digits (m <= 999), and the tests with ids near 10^9 (mode big) stop at about 8 * 10^4 songs.
# mode (the song ids):
#   rand   - uniform in 1..m
#   big    - m different random ids in 1..10^9, each song picks one of them
#   blocks - runs of the same song (length 1..8), the song of each run uniform in 1..m
#   cycle  - 1, 2, ..., m, 1, 2, ..., m, ...: every window of k songs has min(k, m) different songs
#   fade   - the first half uses ids 1..m, the second half uses ids m + 1..2m: old songs leave the
#            window for good, so a map that never erases keys grows far too big
#   rare   - common songs 1..m, and with chance 20 / k a rare song from m + 1..999 (or m + 1..2m if
#            m >= 999): the distinct count of a window moves up and down around m + 20
#   collide - ids that are different but leave the same remainder mod 100000 or mod 65536 (catches a
#             count array indexed by id % size)
import random
import sys

args = sys.stdin.readline().split()
seed, n, k, d = int(args[0]), int(args[1]), int(args[2]), int(args[3])
mode = args[4] if len(args) > 4 else "rand"
m = int(args[5]) if len(args) > 5 else 10
rng = random.Random(seed)

if mode == "rand":
    a = [rng.randint(1, m) for _ in range(n)]
elif mode == "big":
    pool = rng.sample(range(1, 10**9 + 1), m)
    pool[0] = 10**9
    a = [rng.choice(pool) for _ in range(n)]
elif mode == "blocks":
    a = []
    while len(a) < n:
        a += [rng.randint(1, m)] * rng.randint(1, 8)
    a = a[:n]
elif mode == "cycle":
    a = [i % m + 1 for i in range(n)]
elif mode == "fade":
    h = n // 2
    a = [rng.randint(1, m) for _ in range(h)] + [rng.randint(m + 1, 2 * m) for _ in range(n - h)]
elif mode == "rare":
    top = 999 if m < 999 else 2 * m
    p = 20 / k
    a = [rng.randint(m + 1, top) if rng.random() < p else rng.randint(1, m) for _ in range(n)]
elif mode == "collide":
    pool = [1 + 100000 * i for i in range(m)] + [1 + 65536 * i for i in range(1, m)]
    a = [rng.choice(pool) for _ in range(n)]
else:
    raise SystemExit("unknown mode " + mode)

if d <= 0:
    cnt = {}
    seen = []
    for i in range(n):
        cnt[a[i]] = cnt.get(a[i], 0) + 1
        if i >= k:
            cnt[a[i - k]] -= 1
            if cnt[a[i - k]] == 0:
                del cnt[a[i - k]]
        if i >= k - 1:
            seen.append(len(cnt))
    if d == 0:
        freq = {}
        for x in seen:
            freq[x] = freq.get(x, 0) + 1
        d = max(freq, key=lambda x: (freq[x], -x))
    elif d == -1:
        d = seen[0]
    else:
        d = min(k, max(seen) + 1)

sys.stdout.write(f"{n} {k} {d}\n" + " ".join(map(str, a)) + "\n")
