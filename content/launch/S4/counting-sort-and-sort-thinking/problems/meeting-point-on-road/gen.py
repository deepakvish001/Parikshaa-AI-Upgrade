# Args: seed n maxv mode. Prints one test: n, then the n house positions.
# Size note: the statement allows n up to 2 * 10^5 and positions from -10^9 to 10^9, but
# 2 * 10^5 positions of 12 bytes would pass the 900 KB test cap. So the tests with
# n = 2 * 10^5 use maxv = 99 (at most 4 bytes per position, sign included), and the tests with
# positions near 10^9 use n up to 6 * 10^4.
# Modes:
#   random  - every position uniform in -maxv..maxv
#   pos     - every position in 0..maxv
#   dup     - only 4 different positions, many houses on each
#   split   - half the houses at -maxv, half at maxv (the largest totals)
#   gap     - even n: the lower half in -maxv..-maxv/2, the upper half in maxv/2..maxv, so the
#             2 middle houses are far apart and the smallest best point matters
#   sorted  - random positions printed in increasing order
import random
import sys

args = sys.stdin.readline().split()
seed, n, maxv = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)

if mode == "pos":
    x = [rng.randint(0, maxv) for _ in range(n)]
elif mode == "dup":
    pts = [rng.randint(-maxv, maxv) for _ in range(4)]
    x = [rng.choice(pts) for _ in range(n)]
elif mode == "split":
    x = [-maxv] * (n // 2) + [maxv] * (n - n // 2)
    rng.shuffle(x)
elif mode == "gap":
    h = max(1, maxv // 2)
    x = [rng.randint(-maxv, -h) for _ in range(n // 2)] + [rng.randint(h, maxv) for _ in range(n - n // 2)]
    rng.shuffle(x)
else:
    x = [rng.randint(-maxv, maxv) for _ in range(n)]
    if mode == "sorted":
        x.sort()
print(n)
print(" ".join(map(str, x)))
