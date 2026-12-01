# Args: seed n maxv mode. Prints one test: n, then a[1..n] on 1 line.
# Size note: the statement allows n up to 2 * 10^5 and a[i] up to 10^9, but 2 * 10^5 values of
# 11 bytes would pass the 900 KB cap. So the tests with n = 2 * 10^5 use values up to 999 (at
# most 4 bytes each), and the tests with values up to 10^9 use n up to 7 * 10^4.
# Modes:
#   random   - a[i] uniform in 1..maxv (the gcds are mostly 1)
#   common   - a[i] = g * k with one g for all; the gcd of everything is g
#   outlier  - like common, but one random position holds a value not divisible by g;
#              removing it raises the gcd back to g (the unique best)
#   equal    - every a[i] is the same value (every answer ties)
#   firstout - the outlier is at position 1
#   lastout  - the outlier is at position n
import random
import sys

args = sys.stdin.readline().split()
seed, n, maxv = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)


def common_values():
    g = rng.randint(2, max(2, maxv // 10))
    kmax = max(1, maxv // g)
    return g, [g * rng.randint(1, kmax) for _ in range(n)]


if mode == "common":
    _, a = common_values()
elif mode in ("outlier", "firstout", "lastout"):
    g, a = common_values()
    pos = {"outlier": rng.randint(0, n - 1), "firstout": 0, "lastout": n - 1}[mode]
    v = rng.randint(1, maxv)
    while v % g == 0:
        v = rng.randint(1, maxv)
    a[pos] = v
elif mode == "equal":
    v = rng.randint(1, maxv)
    a = [v] * n
else:
    a = [rng.randint(1, maxv) for _ in range(n)]
print(n)
print(" ".join(map(str, a)))
