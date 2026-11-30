# Args: seed n m q maxv mode. Prints one test: "n m q", n rows of m mango counts, then q queries "r1 c1 r2 c2".
# Size note: the statement allows n, m up to 1000, q up to 2 * 10^5 and counts up to 10^9, but a full
# 1000 x 1000 grid alone would pass the 900 KB test cap. So the largest tests are smaller: 500 x 500
# cells of 1 digit with 3.2 * 10^4 queries (the slow per-query loop gets 8 * 10^9 additions), or
# 250 x 250 cells of 10^9 (totals far above 2^31), or few cells with up to 4 * 10^4 queries.
# Modes:
#   random - counts uniform in 0..maxv; queries are random rectangles, with some single cells and some whole grids
#   full   - counts uniform in 0..maxv; every query is the whole grid (the slow loop adds n * m cells each time)
#   big    - every count is maxv; random queries (totals pass 2^31 when maxv = 10^9)
#   inner  - random counts; every query has r1 >= 2 and c1 >= 2 when possible (the add-back term matters)
#   single - random counts; every query is 1 cell
#   edge   - random counts; every query touches the last row or the last column
#   bigfull- every count is maxv and every query is the whole grid (the largest totals)
#   zero   - every count is 0
import random
import sys

args = sys.stdin.readline().split()
seed, n, m, q, maxv = (int(x) for x in args[:5])
mode = args[5] if len(args) > 5 else "random"
rng = random.Random(seed)

if mode in ("big", "bigfull"):
    rows = [[maxv] * m for _ in range(n)]
elif mode == "zero":
    rows = [[0] * m for _ in range(n)]
else:
    rows = [[rng.randint(0, maxv) for _ in range(m)] for _ in range(n)]


def span(size, low=1):
    if low > size:
        low = 1
    x, y = rng.randint(low, size), rng.randint(low, size)
    return min(x, y), max(x, y)


queries = []
for t in range(q):
    if mode in ("full", "bigfull"):
        r1, c1, r2, c2 = 1, 1, n, m
    elif mode == "single":
        r1 = r2 = rng.randint(1, n)
        c1 = c2 = rng.randint(1, m)
    elif mode == "inner":
        r1, r2 = span(n, 2)
        c1, c2 = span(m, 2)
    elif mode == "edge":
        r1, r2 = span(n)
        c1, c2 = span(m)
        if t % 2 == 0:
            r2 = n
        else:
            c2 = m
    else:
        pick = rng.randint(1, 10)
        if pick == 1:
            r1, c1, r2, c2 = 1, 1, n, m
        elif pick == 2:
            r1 = r2 = rng.randint(1, n)
            c1 = c2 = rng.randint(1, m)
        else:
            r1, r2 = span(n)
            c1, c2 = span(m)
    queries.append(f"{r1} {c1} {r2} {c2}")

out = [f"{n} {m} {q}"]
out += [" ".join(map(str, r)) for r in rows]
out += queries
print("\n".join(out))
