# Args: seed n maxv mode [z]. Prints one test: n, then the n cards a[1..n], strictly increasing.
# The generator picks d[i] = a[i] - i as a non-decreasing list and sets a[i] = d[i] + i, so the
# cards always rise by at least 1 per seat. maxv bounds |d[i]|; it is clamped so |a[i]| <= 10^9.
# Modes:
#   random  - d[i] sorted, uniform in -maxv..maxv (a match only by luck)
#   hit     - negative d's, then a run of z zeros (z seats match, default random), then positives
#   miss    - d's skip 0: negatives, then positives (no seat matches, the cards jump over i)
#   allneg  - every d[i] < 0 (every card below its seat): -1
#   allpos  - every d[i] > 0 (every card above its seat): -1
#   allzero - a[i] = i for every seat: the answer is 1
#   last    - only seat n matches
#   first   - seat 1 matches, d[i] = 0 for a run of z seats from seat 1
import random
import sys

args = sys.stdin.readline().split()
seed, n, maxv = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
z = int(args[4]) if len(args) > 4 else 0
rng = random.Random(seed)
maxv = max(1, min(maxv, 10**9 - n))


def neg(k):
    return sorted(rng.randint(-maxv, -1) for _ in range(k))


def pos(k):
    return sorted(rng.randint(1, maxv) for _ in range(k))


if mode == "hit":
    if z <= 0:
        z = rng.randint(1, max(1, n // 3))
    z = min(z, n)
    left = rng.randint(0, n - z)
    d = neg(left) + [0] * z + pos(n - z - left)
elif mode == "miss":
    left = rng.randint(0, n)
    d = neg(left) + pos(n - left)
elif mode == "allneg":
    d = neg(n)
elif mode == "allpos":
    d = pos(n)
elif mode == "allzero":
    d = [0] * n
elif mode == "last":
    d = neg(n - 1) + [0]
elif mode == "first":
    z = max(1, min(z if z > 0 else 1, n))
    d = [0] * z + pos(n - z)
else:
    d = sorted(rng.randint(-maxv, maxv) for _ in range(n))
a = [d[i] + i + 1 for i in range(n)]
print(n)
print(" ".join(map(str, a)))
