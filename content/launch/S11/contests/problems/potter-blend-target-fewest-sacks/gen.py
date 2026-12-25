import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
M = 10**9
X = Y = M // 2
pts = []
if kind == "grid":
    X, Y = rng.randint(1, 5), rng.randint(1, 5)
    pts = [(rng.randint(0, 6), rng.randint(0, 6)) for _ in range(n)]
elif kind == "wide":
    X, Y = rng.randint(0, M), rng.randint(0, M)
    pts = [(rng.randint(0, M), rng.randint(0, M)) for _ in range(n)]
elif kind == "ray":
    X, Y = 3, 3
    for _ in range(n):
        k = rng.randint(1, 1000)
        pts.append((X + 2 * k, Y + 3 * k))
elif kind == "side":
    while len(pts) < n:
        x, y = rng.randint(0, M), rng.randint(Y + 1, M)
        pts.append((x, y))
elif kind == "line":
    X = Y = 500
    pts = [(rng.randint(0, 1000), 0) for _ in range(n)]
    pts = [(x, x) for x, _ in pts if x != 500] or [(1, 1)]
    if rng.random() < 0.5:
        pts = [(x % 500, x % 500) for x, _ in pts]
    while len(pts) < n:
        pts.append(pts[0])
elif kind == "cross":
    X, Y = 1000, 1000
    pts = [(1001, 1001), (999, 999)]
    far = [(0, 100000), (100000, 0), (100000, 100000), (0, 0 + 7)]
    pts += far[: max(0, min(4, n - 2))]
    while len(pts) < n:
        pts.append((rng.randint(100, 900), rng.randint(1100, 1900)))
    rng.shuffle(pts)
    pts = pts[: max(n, 2)]
elif kind == "nearin" or kind == "nearout":
    K = 4 * 10**8 + rng.randint(0, 1000)
    pts = [(X + K, Y + K + 1), (X - K - 1, Y - K - 2)]
    if kind == "nearin":
        pts.append((X - 1000, Y + 1000))
    else:
        pts.append((X + 1000, Y - 1000))
    while len(pts) < n:
        k = rng.randint(1, K // 2)
        pts.append((X + k, Y + k + 1) if rng.random() < 0.5 else pts[2])
    rng.shuffle(pts)
elif kind == "ring":
    def around(x, y):
        return (X + x, Y + y)

    base = [(10**8, 1), (-(10**8), 10**7), (-3, -(10**8))]
    pts = [around(*p) for p in base]
    while len(pts) < n:
        a = rng.randint(1, 10**8)
        pts.append(around(a, rng.randint(1, 10**8)))
    rng.shuffle(pts)
elif kind == "hit":
    X, Y = rng.randint(0, M), rng.randint(0, M)
    pts = [(rng.randint(0, M), rng.randint(0, M)) for _ in range(n - 1)] + [(X, Y)]
elif kind == "corner":
    X = Y = 0
    pts = [(rng.randint(1, M), rng.randint(1, M)) for _ in range(n)]
print(len(pts), X, Y)
for x, y in pts:
    print(x, y)
