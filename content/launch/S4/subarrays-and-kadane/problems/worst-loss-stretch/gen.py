# Args: seed n maxv mode. Prints one test: "n", then the n daily results v[1..n].
# Size note: the statement allows n up to 2 * 10^5 and |v[i]| up to 10^9, but 2 * 10^5 values of
# up to 12 bytes would pass the 900 KB test cap. So the tests with n = 2 * 10^5 use maxv = 99 (at
# most 4 bytes per value), and the tests with values up to 10^9 use n up to 6 * 10^4.
# Modes:
#   random - every result uniform in -maxv..maxv
#   pos    - every result in 1..maxv (no loss at all: the answer is the smallest day)
#   neg    - every result in -maxv..-1 (the answer is the total of all days)
#   zero   - every result is 0
#   dip    - small profits, with 1 long bad season in the middle that still has some good days
#   bigneg - results near -maxv with rare profits: totals far below -2^31 when maxv = 10^9
import random
import sys

args = sys.stdin.readline().split()
seed, n, maxv = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)
small = max(1, maxv // 4)

if mode == "pos":
    v = [rng.randint(1, maxv) for _ in range(n)]
elif mode == "neg":
    v = [rng.randint(-maxv, -1) for _ in range(n)]
elif mode == "zero":
    v = [0] * n
elif mode == "dip":
    a, b = n // 3, 2 * n // 3
    v = [rng.randint(-small, maxv) if a <= i < b and rng.random() < 0.3 else
         (rng.randint(-maxv, 0) if a <= i < b else rng.randint(1, small)) for i in range(n)]
elif mode == "bigneg":
    v = [-(maxv - rng.randint(0, 9)) if rng.random() < 0.97 else rng.randint(1, maxv // 2) for _ in range(n)]
else:
    v = [rng.randint(-maxv, maxv) for _ in range(n)]
print(n)
print(" ".join(map(str, v)))
