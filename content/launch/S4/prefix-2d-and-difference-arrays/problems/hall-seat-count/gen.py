# Args: seed n m q free mode. Prints one test: "n m q", n rows of the hall map ('.' free, '#' taken),
# then q queries "r1 c1 r2 c2". `free` is the chance in percent (0..100) that a seat is free.
# Size note: the statement allows n, m up to 1000 and q up to 10^5, but a full 1000 x 1000 map alone
# (about 1 MB) would pass the 900 KB test cap. So the largest maps here have at most 6.4 * 10^5 seats
# (800 x 800, 1000 x 600, ...), and the test with q = 10^5 has a 1 x 1 hall.
# Modes:
#   random - random seats; random blocks, with some single seats and some whole halls
#   full   - random seats; every block is the whole hall
#   single - random seats; every block is 1 seat
#   inner  - random seats; every block has r1 >= 2 and c1 >= 2 when possible
#   edge   - random seats; every block touches the last row or the last column
#   rowtop - every block's first row is all free and the rest of the hall is taken (r1 must stay in)
import random
import sys

args = sys.stdin.readline().split()
seed, n, m, q, free = (int(x) for x in args[:5])
mode = args[5] if len(args) > 5 else "random"
rng = random.Random(seed)


def span(size, low=1):
    if low > size:
        low = 1
    x, y = rng.randint(low, size), rng.randint(low, size)
    return min(x, y), max(x, y)


queries = []
for t in range(q):
    if mode == "full":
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
    queries.append((r1, c1, r2, c2))

if mode == "rowtop":
    tops = set(rng.sample(range(1, n + 1), min(n, 3)))
    rows = ["." * m if i in tops else "#" * m for i in range(1, n + 1)]
    queries = []
    top_list = sorted(tops)
    for t in range(q):
        r1 = top_list[t % len(top_list)]
        r2 = rng.randint(r1, n)
        c1, c2 = span(m)
        queries.append((r1, c1, r2, c2))
else:
    rows = ["".join("." if rng.randint(1, 100) <= free else "#" for _ in range(m)) for _ in range(n)]

out = [f"{n} {m} {q}"] + rows + [f"{a} {b} {c} {d}" for a, b, c, d in queries]
print("\n".join(out))
