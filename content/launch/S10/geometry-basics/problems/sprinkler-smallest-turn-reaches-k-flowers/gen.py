import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
M = 10**6
def out(k, pts):
    print(len(pts), k)
    for x, y in pts:
        print(x, y)
def rand_point(r):
    while True:
        p = (rng.randint(-r, r), rng.randint(-r, r))
        if p != (0, 0):
            return p
def rot(p, t):
    x, y = p
    for i in range(t % 4):
        x, y = -y, x
    return (x, y)
def pick_k():
    return rng.choice([1, 2, 2, 3, max(1, n // 2), max(1, n - 1), n, rng.randint(1, n)])
if kind == "small":
    out(pick_k(), [rand_point(2) for i in range(n)])
elif kind == "wide":
    out(pick_k(), [rand_point(8) for i in range(n)])
elif kind == "rays":
    dirs = [rand_point(2) for i in range(3)]
    pts = []
    for i in range(n):
        d = rng.choice(dirs)
        m = rng.randint(1, 3)
        pts.append((d[0] * m, d[1] * m))
    out(pick_k(), pts)
elif kind == "square":
    base = [rand_point(5) for i in range(max(1, n // 4))]
    pts = [rot(p, t) for p in base for t in range(4)]
    rng.shuffle(pts)
    out(rng.choice([2, 3, len(pts) // 4 + 1]), pts)
elif kind == "far":
    out(pick_k(), [rand_point(M) for i in range(n)])
elif kind == "corners":
    out(pick_k(), [(rng.choice([-M, M]), rng.choice([-M, M])) if rng.random() < 0.5 else rand_point(M) for i in range(n)])
elif kind == "ties":
    base = []
    for i in range(n // 4):
        v = rng.randint(M // 2, M)
        base.append((v, v - 1))
    pts = [rot(p, t) for p in base for t in range(4)]
    rng.shuffle(pts)
    out(n // 4 + 1 if rng.random() < 0.5 else 2, pts)
elif kind == "near":
    pts = []
    for i in range(n // 2):
        v = M - rng.randint(0, 40)
        t = rng.randrange(4)
        pts.append(rot((v, v - 1), t))
        pts.append(rot((v - 1, v - 2), t))
    rng.shuffle(pts)
    out(2, pts)
elif kind == "half":
    pts = [(rng.randint(-M, M), rng.randint(1, M)) for i in range(n)]
    out(rng.choice([n, n - 1, n // 2]), pts)
