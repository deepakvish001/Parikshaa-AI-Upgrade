# Args: seed n m k maxv mode. Prints one test: "n m k", then n rows of m plot values.
# Size note: the statement allows n, m up to 1000 and |a[i][j]| up to 10^9, but 10^6 values, or even
# 10^5 values of 11 bytes, would pass the 900 KB test cap. So the biggest grids are 600 x 700 with
# values 0..9 (2 bytes each; the k x k re-adding loop then needs about 1.1 * 10^10 additions),
# grids of 500 x 500 use values -9..9, and the tests with values up to 10^9 have at most 6 * 10^4 plots.
# Modes:
#   random   - every value uniform in -maxv..maxv
#   neg      - every value in -maxv..-1 (the answer is negative)
#   pos      - every value in 1..maxv
#   nonneg   - every value in 0..maxv (1 digit with maxv = 9: the shortest lines, for the biggest grids)
#   zero     - every value is 0 (every square ties, the answer is at row 1, column 1)
#   periodic - a small block of values repeated over the grid, so many squares tie
#   lastbest - small random values, but the bottom-right k x k square is all maxv: it wins alone
#   firstbest- small random values, but the top-left k x k square is all maxv: it wins alone
import random
import sys

args = sys.stdin.readline().split()
seed, n, m, k, maxv = (int(x) for x in args[:5])
mode = args[5] if len(args) > 5 else "random"
rng = random.Random(seed)
small = max(1, maxv // 4)

if mode == "neg":
    a = [[rng.randint(-maxv, -1) for _ in range(m)] for _ in range(n)]
elif mode == "pos":
    a = [[rng.randint(1, maxv) for _ in range(m)] for _ in range(n)]
elif mode == "nonneg":
    a = [[rng.randint(0, maxv) for _ in range(m)] for _ in range(n)]
elif mode == "zero":
    a = [[0] * m for _ in range(n)]
elif mode == "periodic":
    h, w = rng.randint(1, 3), rng.randint(1, 3)
    block = [[rng.randint(-maxv, maxv) for _ in range(w)] for _ in range(h)]
    a = [[block[i % h][j % w] for j in range(m)] for i in range(n)]
elif mode in ("lastbest", "firstbest"):
    a = [[rng.randint(-small, small) for _ in range(m)] for _ in range(n)]
    r0, c0 = (n - k, m - k) if mode == "lastbest" else (0, 0)
    for i in range(r0, r0 + k):
        for j in range(c0, c0 + k):
            a[i][j] = maxv
else:
    a = [[rng.randint(-maxv, maxv) for _ in range(m)] for _ in range(n)]
print(n, m, k)
print("\n".join(" ".join(map(str, row)) for row in a))
