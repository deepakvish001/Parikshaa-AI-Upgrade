# Args: seed n maxv mode. Prints one test: n, then the n scores.
# Size note: the statement allows n up to 10^5 and scores up to 10^9, but 10^5 scores of 11
# bytes would pass the 900 KB test cap. So the tests with n = 10^5 use maxv up to 999999
# (at most 7 bytes per score), and the tests with scores near 10^9 use n up to 6 * 10^4.
# Modes:
#   random  - every score uniform in 0..maxv
#   allbig  - every score in n..maxv (needs maxv >= n): the level is n
#   zeros   - every score is 0: the level is 0
#   exact   - pick a level h; h scores in h..maxv, the rest in 0..h - 1, with many exactly h
#   flat    - every score is the same value v in 0..maxv
#   asc     - random scores printed in increasing order
#   near    - scores around the level: uniform in 0..2 * sqrt(n) style, many ties near the answer
import random
import sys

args = sys.stdin.readline().split()
seed, n, maxv = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)

if mode == "allbig":
    s = [rng.randint(n, max(n, maxv)) for _ in range(n)]
elif mode == "zeros":
    s = [0] * n
elif mode == "exact":
    h = rng.randint(1, min(n, maxv))
    s = [h if rng.random() < 0.5 else rng.randint(h, maxv) for _ in range(h)]
    s += [rng.randint(0, h - 1) for _ in range(n - h)]
    rng.shuffle(s)
elif mode == "flat":
    v = rng.randint(0, maxv)
    s = [v] * n
elif mode == "near":
    top = min(maxv, max(2, int(2 * n ** 0.5) + 2)) if n > 50 else min(maxv, n + 1)
    s = [rng.randint(0, top) for _ in range(n)]
else:
    s = [rng.randint(0, maxv) for _ in range(n)]
    if mode == "asc":
        s.sort()
print(n)
print(" ".join(map(str, s)))
