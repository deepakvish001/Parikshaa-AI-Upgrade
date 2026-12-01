# Args: seed n maxv mode. Prints one test: n, then the n token numbers in non-decreasing order.
# Size note: the statement allows n up to 10^5 and token numbers up to 10^9, but 10^5 values of
# 11 bytes would pass the 900 KB test cap. So the tests with n = 10^5 use maxv up to 999999 (at
# most 7 bytes per value), and the tests with numbers up to 10^9 use n up to 6 * 10^4.
# Modes:
#   random   - n numbers uniform in 1..maxv, sorted (repeats happen when maxv is small)
#   runs     - blocks of 1 to 6 equal numbers, rising from block to block
#   distinct - n different numbers (maxv >= n), sorted: nothing is removed
#   same     - every number is maxv: only 1 is kept
#   lastnew  - long runs of repeats, and the very last number appears only once
import random
import sys

args = sys.stdin.readline().split()
seed, n, maxv = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)

if mode == "runs" or mode == "lastnew":
    a = []
    v = rng.randint(1, 3)
    while len(a) < n:
        a.extend([v] * rng.randint(2 if mode == "lastnew" else 1, 6))
        v += rng.randint(1, max(1, (maxv - v) // max(1, n - len(a)) if maxv > v else 1))
    a = a[:n]
    if mode == "lastnew" and n >= 2:
        a[-1] = a[-2] + 1
    a = [min(x, maxv) if mode == "runs" else x for x in a]
    a.sort()
elif mode == "distinct":
    a = sorted(rng.sample(range(1, maxv + 1), n))
elif mode == "same":
    a = [maxv] * n
else:
    a = sorted(rng.randint(1, maxv) for _ in range(n))
print(n)
print(" ".join(map(str, a)))
