# Args: seed n maxv mode. Prints one test: n, then the n round scores v[1..n].
# Size note: the statement allows n up to 2 * 10^5 and |v[i]| up to 10^9, but 2 * 10^5 values of
# 11 bytes would pass the 900 KB test cap. So the tests with n = 2 * 10^5 use maxv = 99 (at most
# 4 bytes per value), and the tests with values up to 10^9 use n up to 6 * 10^4.
# Modes:
#   random - every score uniform in -maxv..maxv
#   neg    - every score in -maxv..-1 (both answers are the largest single score)
#   pos    - every score in 1..maxv (both answers are the sum of everything)
#   nonpos - every score in -maxv..0, with at least one 0 (both answers are 0)
#   onepos - every score negative except one positive score in a random place
#   spiky  - big positive scores separated by bigger losses: the best block is 1 score,
#            but the best pick adds all the positives
#   max    - every score is maxv
import random
import sys

args = sys.stdin.readline().split()
seed, n, maxv = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)

if mode == "neg":
    v = [rng.randint(-maxv, -1) for _ in range(n)]
elif mode == "pos":
    v = [rng.randint(1, maxv) for _ in range(n)]
elif mode == "nonpos":
    v = [rng.randint(-maxv, 0) for _ in range(n)]
    v[rng.randrange(n)] = 0
elif mode == "onepos":
    v = [rng.randint(-maxv, -1) for _ in range(n)]
    v[rng.randrange(n)] = rng.randint(1, maxv)
elif mode == "spiky":
    half = max(1, maxv // 2)
    v = [rng.randint(half, maxv) if i % 2 == 0 else -maxv for i in range(n)]
elif mode == "max":
    v = [maxv] * n
else:
    v = [rng.randint(-maxv, maxv) for _ in range(n)]
print(n)
print(" ".join(map(str, v)))
