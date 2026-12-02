# Args: seed n maxv mode. Prints one test: n, then the n sack weights w[1..n].
# Size note: the statement allows n up to 2 * 10^5 and weights up to 10^9, but 2 * 10^5 values of
# 11 bytes would pass the 900 KB test cap. So the tests with n = 2 * 10^5 use maxv <= 99 (at most
# 3 bytes each), and the tests with weights near 10^9 use n up to 6 * 10^4.
# Modes:
#   random - every weight uniform in 1..maxv
#   equal  - every weight is maxv: every even-length stretch is fair (the largest answers)
#   pairs  - w[2k - 1] = w[2k], each pair random: many fair stretches of every even length
#   odd    - blocks like "a, a + b, b": a fair stretch of odd length in every block
#   drift  - Ramu's sacks weigh maxv, Shamu's 1: the balance only grows, so 0 fair stretches
#   wrap   - Ramu's sacks near 10^9, Shamu's tiny: balances run far past 2^31 (the int trap)
import random
import sys

args = sys.stdin.readline().split()
seed, n, maxv = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)

if mode == "equal":
    w = [maxv] * n
elif mode == "pairs":
    w = []
    while len(w) < n:
        v = rng.randint(1, maxv)
        w += [v, v]
    w = w[:n]
elif mode == "odd":
    w = []
    while len(w) < n:
        a, b = rng.randint(1, maxv // 2 or 1), rng.randint(1, maxv // 2 or 1)
        w += [a, a + b, b] if len(w) % 2 == 0 else [rng.randint(1, maxv)]
    w = w[:n]
elif mode == "drift":
    w = [maxv if i % 2 == 0 else 1 for i in range(n)]
elif mode == "wrap":
    w = [rng.randint(maxv - 1000, maxv) if i % 2 == 0 else rng.randint(1, 3) for i in range(n)]
else:
    w = [rng.randint(1, maxv) for _ in range(n)]
print(n)
print(" ".join(map(str, w)))
