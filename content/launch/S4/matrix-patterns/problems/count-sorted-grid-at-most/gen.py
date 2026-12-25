# Args: seed n m q gmode qmode [vmax]. Prints one test: "n m q", the n rows of the rate chart, then q budgets.
# Size note: the stated limits are n, m <= 500, prices up to 10^9 and q <= 2 * 10^4. A 500 x 500 chart of
# 10-digit prices would be about 2.7 MB, far over the 900 KB input cap. So the tests with 500 x 500 cells use
# 2-digit prices (gmode small, 0..99), and the tests with prices near 10^9 (gmode high, rand with a big vmax)
# use smaller charts. The 500 x 500 tests use 1.7 * 10^4 budgets, and the tests with q = 2 * 10^4
# use a 200 x 200 chart or 1 row or 1 column, so the Python reference stays well under half its limit.
# gmode (the chart; every row and every column is non-decreasing):
#   rand  - each cell = max(cell above, cell to the left) + a random step, kept <= vmax
#   small - prices 0..99 that grow along the diagonal, with random bumps (the 500 x 500 tests)
#   high  - prices near 10^9: 10^9 - 1000 plus small steps
#   dup   - most steps are 0: long runs of equal prices
#   flat  - every cell has the same price
#   rows  - each row has 1 price, rows grow downwards
#   cols  - each column has 1 price, columns grow to the right
# qmode (the budgets):
#   rand  - uniform between (smallest price - 1) and (largest price + 1), kept in 0..10^9
#   cells - each budget is a price that is in the chart (budget = price, so "at most" must count it)
#   out   - below the smallest price (when it is above 0) or at least the largest price
#   all   - every budget is 10^9: every cell is affordable
#   none  - every budget is (smallest price - 1): nothing is affordable (needs smallest price >= 1)
#   mix   - rand, cells and out mixed
#   alt   - dear and cheap budgets take turns (catches a pointer or count kept from the last family)
import random
import sys

args = sys.stdin.readline().split()
seed, n, m, q = int(args[0]), int(args[1]), int(args[2]), int(args[3])
gmode = args[4] if len(args) > 4 else "rand"
qmode = args[5] if len(args) > 5 else "rand"
vmax = int(args[6]) if len(args) > 6 else 1000
rng = random.Random(seed)
TOP = 10**9

g = [[0] * m for _ in range(n)]
if gmode in ("rand", "high", "dup"):
    if gmode == "high":
        base, cap, step = TOP - 1000, TOP, 1
    else:
        base, cap = rng.randint(0, max(0, vmax // 10)), vmax
        step = max(1, (vmax - base) // max(1, n + m))
    for i in range(n):
        for j in range(m):
            v = base
            if i:
                v = max(v, g[i - 1][j])
            if j:
                v = max(v, g[i][j - 1])
            if gmode == "dup":
                v += step if rng.random() < 0.2 else 0
            else:
                v += rng.randint(0, step)
            g[i][j] = min(cap, v)
elif gmode == "small":
    span = max(1, n + m - 2)
    for i in range(n):
        for j in range(m):
            v = (i + j) * 99 // span + rng.randint(0, 1)
            if i:
                v = max(v, g[i - 1][j])
            if j:
                v = max(v, g[i][j - 1])
            g[i][j] = min(99, v)
elif gmode == "flat":
    v = rng.randint(1, vmax)
    g = [[v] * m for _ in range(n)]
elif gmode == "rows":
    v = rng.randint(1, max(1, vmax // 2))
    for i in range(n):
        v = min(vmax, v + rng.randint(0, 3))
        g[i] = [v] * m
elif gmode == "cols":
    vals = []
    v = rng.randint(1, max(1, vmax // 2))
    for j in range(m):
        v = min(vmax, v + rng.randint(0, 3))
        vals.append(v)
    g = [vals[:] for _ in range(n)]
else:
    raise SystemExit("unknown gmode " + gmode)

lo, hi = g[0][0], g[n - 1][m - 1]


def budget(mode):
    if mode == "mix":
        mode = rng.choice(["rand", "cells", "out"])
    if mode == "rand":
        return rng.randint(max(0, lo - 1), min(TOP, hi + 1))
    if mode == "cells":
        return g[rng.randrange(n)][rng.randrange(m)]
    if mode == "out":
        if lo > 0 and rng.random() < 0.5:
            return rng.randint(0, lo - 1)
        return rng.randint(hi, min(TOP, hi + 5))
    if mode == "all":
        return TOP
    if mode == "none":
        return max(0, lo - 1)
    raise SystemExit("unknown qmode " + mode)


budgets = []
for i in range(q):
    if qmode == "alt":
        near = rng.randint(0, (hi - lo) // 5)
        budgets.append(hi - near if i % 2 == 0 else lo + near)
    else:
        budgets.append(budget(qmode))
lines = [f"{n} {m} {q}"]
lines += [" ".join(map(str, row)) for row in g]
lines += [str(x) for x in budgets]
sys.stdout.write("\n".join(lines) + "\n")
