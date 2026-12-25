# Args: seed n maxx d mode. Prints one test: "n d", then n km marks in non-decreasing order.
# Size note: the statement allows n up to 2 * 10^5 and marks up to 10^9, but 2 * 10^5 marks of
# 11 bytes would pass the 900 KB test cap. So the tests with n = 2 * 10^5 use maxx <= 999
# (many sites share a mark), and the tests with marks up to 10^9 use n up to 6 * 10^4.
# Modes:
#   random    - n marks uniform in 0..maxx, sorted (repeats allowed)
#   distinct  - n different marks from 0..maxx, sorted (needs maxx >= n)
#   step      - the marks are 0, s, 2s, ... with s = d // 2 or 1, so many pairs are exactly d apart
#   clustered - a few tight groups far apart
#   exactgap - big groups of equal marks, the next group d or d + 1 km further (off-by-one, ties)
import random
import sys

args = sys.stdin.readline().split()
seed, n, maxx, d = int(args[0]), int(args[1]), int(args[2]), int(args[3])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)

if mode == "distinct":
    x = sorted(rng.sample(range(0, maxx + 1), n))
elif mode == "step":
    s = max(1, d // 2)
    x = [min(maxx, i * s) for i in range(n)]
elif mode == "exactgap":
    size = max(1, n // (maxx // (d + 1) + 1))
    x, m = [], 0
    while len(x) < n:
        x += [min(maxx, m)] * rng.randint(1, size)
        m += rng.choice([d, d, d + 1])
    x = x[:n]
elif mode == "clustered":
    x = []
    while len(x) < n:
        centre = rng.randint(0, maxx)
        width = rng.randint(0, max(0, d))
        x += [min(maxx, centre + rng.randint(0, width)) for _ in range(rng.randint(1, max(1, n // 5)))]
    x = sorted(x[:n])
else:
    x = sorted(rng.randint(0, maxx) for _ in range(n))
print(n, d)
print(" ".join(map(str, x)))
