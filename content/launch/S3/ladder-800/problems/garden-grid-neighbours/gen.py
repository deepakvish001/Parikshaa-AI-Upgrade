# Args: seed t mode. Prints one test: t, then for each garden a line "n m" and n lines
# of m digits from 1 to 9 (the heights of the plants).
# Modes:
#   small - n and m from 1 to 5, heights 1 to 4 (many ties; the brute checks it)
#   mix   - random sizes up to 100 x 100, heights 1 to 9
#   wrap  - the last row and the last column are all 9s, the rest is low, so pots in row 0
#           and column 0 can be sunny while the far side of the grid is taller
#   diag  - every sunny-looking pot has a taller pot only on a diagonal
#   ties  - heights 5 or 6 only, so equal neighbours are everywhere
#   flat  - every pot has the same height (the answer is 0, or 1 for a 1 x 1 garden)
#   one   - every garden is 1 x 1
#   line  - gardens of 1 row or 1 column
#   max   - gardens of 100 x 100
# The sum of n * m over all gardens stays at most 2 * 10^5.
import random
import sys

args = sys.stdin.readline().split()
seed, t = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "small"
rng = random.Random(seed)
BUDGET = 200000
left = BUDGET
grids = []
for k in range(t):
    rest = t - k - 1
    if mode == "small":
        n, m = rng.randint(1, 5), rng.randint(1, 5)
    elif mode == "one":
        n, m = 1, 1
    elif mode == "max":
        n, m = 100, 100
    elif mode == "line":
        L = rng.randint(1, 100)
        n, m = (1, L) if rng.random() < 0.5 else (L, 1)
    else:
        cap = max(1, (left - rest) // (rest + 1))
        n = rng.randint(1, 100)
        m = rng.randint(1, max(1, min(100, cap // n)))
        if n * m > cap:
            n = max(1, cap // m)
    n = max(1, n)
    m = max(1, m)
    if n * m > left - rest:
        n, m = 1, 1
    left -= n * m
    if mode == "small":
        g = [[rng.randint(1, 4) for _ in range(m)] for _ in range(n)]
    elif mode == "ties":
        g = [[rng.randint(5, 6) for _ in range(m)] for _ in range(n)]
    elif mode == "flat":
        h = rng.randint(1, 9)
        g = [[h] * m for _ in range(n)]
    elif mode == "wrap":
        g = [[rng.randint(1, 3) for _ in range(m)] for _ in range(n)]
        for i in range(0, n, 2):
            g[i][0] = 8
        for j in range(0, m, 2):
            g[0][j] = 8
        if n > 2:
            g[n - 1] = [9] * m
        if m > 2:
            for i in range(n):
                g[i][m - 1] = 9
    elif mode == "diag":
        g = [[rng.randint(1, 3) for _ in range(m)] for _ in range(n)]
        for i in range(0, n, 3):
            for j in range(0, m, 3):
                g[i][j] = 7
                if i + 1 < n and j + 1 < m:
                    g[i + 1][j + 1] = 8
    else:  # mix, one, line, max
        g = [[rng.randint(1, 9) for _ in range(m)] for _ in range(n)]
    grids.append(g)
lines = [str(t)]
for g in grids:
    lines.append(f"{len(g)} {len(g[0])}")
    lines.extend("".join(map(str, row)) for row in g)
print("\n".join(lines))
