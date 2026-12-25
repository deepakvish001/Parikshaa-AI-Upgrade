import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
M = 10**4
def out(pts):
    print(len(pts))
    for x, y in pts:
        print(x, y)
def rand_point(r):
    while True:
        p = (rng.randint(-r, r), rng.randint(-r, r))
        if p != (0, 0):
            return p
if kind == "small":
    out([rand_point(3) for i in range(n)])
elif kind == "lines":
    dirs = [rand_point(3) for i in range(2)] + [(1, 0)]
    pts = []
    for i in range(n):
        d = rng.choice(dirs)
        m = rng.choice([-3, -2, -1, 1, 2, 3])
        pts.append((d[0] * m, d[1] * m))
    out(pts)
elif kind == "axis":
    out([rng.choice([(1, 0), (-1, 0), (0, 1), (0, -1), (2, 2), (-2, -2), (-3, 3)]) for i in range(n)])
elif kind == "far":
    out([rand_point(M) for i in range(n)])
elif kind == "corners":
    out([(rng.choice([-M, M]), rng.choice([-M, M])) for i in range(n)])
elif kind == "cross":
    out([(M, M) if i % 2 else (-M, M) for i in range(n)])
elif kind == "lower":
    out([(rng.randint(-M, M), -rng.randint(1, M)) for i in range(n)])
elif kind == "oneline":
    out([(k, k) for k in (rng.choice([-1, 1]) * rng.randint(1, M) for i in range(n))])
elif kind == "flat":
    out([(rng.choice([-1, 1]) * rng.randint(1, M), rng.choice([-1, 0, 0, 1])) for i in range(n)])
