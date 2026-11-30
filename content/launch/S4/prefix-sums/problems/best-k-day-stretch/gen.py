# Args: seed n k maxv mode. Prints one test: "n k", then the n daily profits p[1..n].
# Size note: the statement allows n up to 2 * 10^5 and |p[i]| up to 10^9, but 2 * 10^5 values of
# 11 bytes would pass the 900 KB test cap. So the tests with n = 2 * 10^5 use maxv = 99 (at most
# 4 bytes per value), and the tests with values up to 10^9 use n up to 6 * 10^4.
# Modes:
#   random   - every profit uniform in -maxv..maxv
#   neg      - every profit in -maxv..-1 (the answer is negative)
#   pos      - every profit in 1..maxv
#   zero     - every profit is 0 (every window ties, the answer starts on day 1)
#   periodic - a short block repeated, so many windows tie
#   lastbest - random small profits, but the last k days are maxv: the last window wins alone
#   firstbest- the first k days are maxv, the rest random small: the first window wins alone
import random
import sys

args = sys.stdin.readline().split()
seed, n, k, maxv = int(args[0]), int(args[1]), int(args[2]), int(args[3])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
small = max(1, maxv // 4)

if mode == "neg":
    p = [rng.randint(-maxv, -1) for _ in range(n)]
elif mode == "pos":
    p = [rng.randint(1, maxv) for _ in range(n)]
elif mode == "zero":
    p = [0] * n
elif mode == "periodic":
    block = [rng.randint(-maxv, maxv) for _ in range(rng.randint(1, 4))]
    p = [block[i % len(block)] for i in range(n)]
elif mode == "lastbest":
    p = [rng.randint(-small, small) for _ in range(n - k)] + [maxv] * k
elif mode == "firstbest":
    p = [maxv] * k + [rng.randint(-small, small) for _ in range(n - k)]
else:
    p = [rng.randint(-maxv, maxv) for _ in range(n)]
print(n, k)
print(" ".join(map(str, p)))
