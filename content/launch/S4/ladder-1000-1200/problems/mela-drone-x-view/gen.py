# Args: seed t n m maxv shape vmode. Prints one test: t, then t grids.
# Size note: the statement allows up to 10^5 plots in a file with up to 10^9 visitors each, but 10^5
# values of 11 bytes would pass the 900 KB test cap. So the tests with about 10^5 plots use maxv up
# to 9999 (at most 5 bytes per value), and the tests with values near 10^9 use up to 250 x 250 plots.
# shape:
#   fixed - every grid is n x m
#   rand  - every grid is a random size from 1 x 1 up to n x m
# vmode:
#   random - every value uniform in 0..maxv
#   max    - every value is maxv
#   zero   - every value is 0
#   spike  - small values (0..maxv // 100) and 1 plot with maxv
#   lines  - one "/" and one "\" line get maxv, the rest small: the best plot is where they cross
# The total number of plots is cut at 10^5: once the budget is used up, the last grids are 1 x 1.
import random
import sys

args = sys.stdin.readline().split()
seed, t, n, m, maxv = (int(x) for x in args[:5])
shape = args[5] if len(args) > 5 else "fixed"
vmode = args[6] if len(args) > 6 else "random"
rng = random.Random(seed)
budget = 100000
lines = [str(t)]
for case in range(t):
    left = t - case - 1
    if shape == "rand":
        r, c = rng.randint(1, n), rng.randint(1, m)
    else:
        r, c = n, m
    while r * c > budget - left:
        if r >= c and r > 1:
            r -= 1
        elif c > 1:
            c -= 1
        else:
            break
    budget -= r * c
    small = max(0, maxv // 100)
    if vmode == "max":
        g = [[maxv] * c for _ in range(r)]
    elif vmode == "zero":
        g = [[0] * c for _ in range(r)]
    elif vmode == "spike":
        g = [[rng.randint(0, small) for _ in range(c)] for _ in range(r)]
        g[rng.randrange(r)][rng.randrange(c)] = maxv
    elif vmode == "lines":
        g = [[rng.randint(0, small) for _ in range(c)] for _ in range(r)]
        pi, pj = rng.randrange(r), rng.randrange(c)
        for i in range(r):
            for j in range(c):
                if i + j == pi + pj or i - j == pi - pj:
                    g[i][j] = maxv
    else:
        g = [[rng.randint(0, maxv) for _ in range(c)] for _ in range(r)]
    lines.append(f"{r} {c}")
    for row in g:
        lines.append(" ".join(map(str, row)))
print("\n".join(lines))
