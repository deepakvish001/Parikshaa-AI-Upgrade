# Args: seed n k maxv mode. Prints "n k", then n daily profits.
# Size note: the statement allows n up to 2 * 10^5 and profits from -10^9 to 10^9, but
# 2 * 10^5 values of 12 bytes would pass the 900 KB test cap. So the tests with n = 2 * 10^5
# use maxv = 99 (at most 4 bytes per value), and the tests with profits up to 10^9 in size
# keep n at most 6 * 10^4.
# k = 0 means k = n (only the whole season counts).
# Modes:
#   random - profits uniform in -maxv..maxv
#   neg    - every profit in -maxv..-1: the answer is negative, and often not a whole number
#   pos    - every profit in 1..maxv
#   alt    - maxv, 0, maxv, 0, ...: with even k, a stretch of k + 1 days beats every k-day one
#   spike  - small random profits with 1 huge day: a long stretch around it may win
#   flat   - every profit equal to maxv (the answer is maxv)
#   half   - profits alternate -maxv and -maxv + 1: averages end in .5 below 0
import random
import sys

args = sys.stdin.readline().split()
seed, n, k, maxv = (int(x) for x in args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
if k == 0 or k > n:
    k = n

if mode == "neg":
    p = [rng.randint(-maxv, -1) for _ in range(n)]
elif mode == "pos":
    p = [rng.randint(1, maxv) for _ in range(n)]
elif mode == "alt":
    p = [maxv if i % 2 == 0 else 0 for i in range(n)]
elif mode == "spike":
    small = max(1, maxv // 20)
    p = [rng.randint(-small, small) for _ in range(n)]
    p[rng.randrange(n)] = maxv
elif mode == "flat":
    p = [maxv] * n
elif mode == "half":
    p = [-maxv if i % 2 == 0 else -maxv + 1 for i in range(n)]
else:
    p = [rng.randint(-maxv, maxv) for _ in range(n)]
print(n, k)
print(" ".join(map(str, p)))
