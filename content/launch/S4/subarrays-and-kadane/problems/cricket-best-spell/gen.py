# Args: seed n maxv mode. Prints one test: "n", then the n net values v[1..n] of the overs.
# Size note: the statement allows n up to 2 * 10^5 and |v[i]| up to 10^9, but 2 * 10^5 values of
# up to 12 bytes would pass the 900 KB test cap. So the tests with n = 2 * 10^5 use maxv = 99 (at
# most 4 bytes per value), and the tests with values up to 10^9 use n up to 6 * 10^4.
# Modes:
#   random  - every value uniform in -maxv..maxv
#   neg     - every value in -maxv..-1 (the answer is the largest single value, a negative number)
#   pos     - every value in 1..maxv (the answer is the whole match)
#   zero    - every value is 0 (the answer is 0 1 1)
#   ties    - values from a small set with many zero-sum pieces, so many blocks tie for the best
#   reset   - a long losing start, then random values: the best block starts after a fresh start
#   big     - values near maxv with rare small dips: totals far above 2^31 when maxv = 10^9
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
elif mode == "zero":
    v = [0] * n
elif mode == "ties":
    a = max(1, maxv // 10)
    pool = [a, -a, 2 * a, -2 * a, 0]
    v = [rng.choice(pool) for _ in range(n)]
elif mode == "reset":
    head = n // 3
    v = [-maxv] * head + [rng.randint(-maxv // 2, maxv) for _ in range(n - head)]
elif mode == "big":
    v = [maxv - rng.randint(0, 9) if rng.random() < 0.97 else -rng.randint(1, maxv // 2) for _ in range(n)]
else:
    v = [rng.randint(-maxv, maxv) for _ in range(n)]
print(n)
print(" ".join(map(str, v)))
