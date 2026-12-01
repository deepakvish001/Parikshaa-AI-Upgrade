# Args: seed n k maxv mode. Prints one test: "n k", then the n daily readings d[1..n].
# Size note: the statement allows n up to 2 * 10^5 and readings up to 10^9, but then both the input
# and the n - k + 1 printed totals would pass the 900 KB test cap. So the tests with n = 2 * 10^5
# use maxv = 9 and either a small k (totals of 1 to 3 digits) or k = n / 2 (about 10^5 totals of
# at most 6 digits), and the tests with readings up to 10^9 use n up to 6 * 10^4.
# Modes:
#   random - every reading uniform in 0..maxv
#   zero   - every reading is 0 (every total is 0)
#   full   - every reading is maxv (every total is k * maxv)
#   spike  - small readings, and 1 day of maxv in the middle: the totals rise, then fall back
#            (a solution that never subtracts keeps them high)
import random
import sys

args = sys.stdin.readline().split()
seed, n, k, maxv = int(args[0]), int(args[1]), int(args[2]), int(args[3])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)

if mode == "zero":
    d = [0] * n
elif mode == "full":
    d = [maxv] * n
elif mode == "spike":
    d = [rng.randint(0, max(1, maxv // 100)) for _ in range(n)]
    d[n // 2] = maxv
else:
    d = [rng.randint(0, maxv) for _ in range(n)]
print(n, k)
print(" ".join(map(str, d)))
