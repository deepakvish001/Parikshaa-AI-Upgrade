import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
B = 10**9
def out(pts, hs):
    print(len(pts))
    for (x, y), h in zip(pts, hs):
        print(x, y, h)
def distinct(k, make):
    seen = set()
    res = []
    while len(res) < k:
        p = make()
        if p != (0, 0) and p not in seen:
            seen.add(p)
            res.append(p)
    return res
if kind in ("small", "equal", "rays", "up"):
    r = 4 if n <= 30 else 120
    if kind == "rays":
        dirs = [(1, 0), (-1, 0), (0, 1), (1, 2), (-1, -2), (2, 3)]
        def make():
            d = rng.choice(dirs)
            k = rng.randint(1, max(6, n))
            return (d[0] * k, d[1] * k)
    else:
        def make():
            return (rng.randint(-r, r), rng.randint(-r, r))
    pts = distinct(n, make)
    if kind == "equal":
        hs = [7] * n
    elif kind == "up":
        hs = [abs(x) + abs(y) for x, y in pts]
    else:
        hs = [rng.randint(1, 4) for i in range(n)]
    out(pts, hs)
elif kind == "big":
    pts = distinct(n, lambda: (rng.randint(-B, B), rng.randint(-B, B)))
    out(pts, [rng.randint(1, B) for i in range(n)])
elif kind == "oneray":
    dx, dy = rng.randint(1, 30000), rng.randint(1, 30000)
    ks = rng.sample(range(1, 33000), n)
    hs = sorted(rng.sample(range(1, B), n))
    order = sorted(range(n), key=lambda i: ks[i])
    res = [0] * n
    for rank, i in enumerate(order):
        res[i] = hs[rank]
    out([(dx * k, dy * k) for k in ks], res)
elif kind == "close":
    base = 999000000
    pts = distinct(n, lambda: (base + rng.randint(0, 10**6 - 1), base + rng.randint(0, 10**6 - 1)))
    pts = []
    for i in range(n):
        v = B - i
        pts.append((v, v - 1))
    rng.shuffle(pts)
    out(pts, [5] * n)
elif kind == "cross":
    pts = []
    for k in range(1, n // 4 + 1):
        pts += [(k, k), (-k, -k), (k, -k), (-k, k)]
    rng.shuffle(pts)
    out(pts, [rng.randint(1, B) for i in pts])
