import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind, X, Y = A[1], A[2], A[3], A[4]
B = 10**9
pts = []
if kind == "small":
    w = A[5]
    pts = [(rng.randint(0, w), rng.randint(0, w)) for _ in range(n)]
elif kind == "same":
    pts = [(7, 7)] * n
elif kind == "row":
    pts = [(i * X, 5) for i in range(n)]
elif kind == "brokenrow":
    pts = [(i * X + (i // 7), 5) for i in range(n)]
elif kind == "column":
    pts = [(3, i * Y) for i in range(n)]
elif kind == "tall":
    pts = [(rng.randint(0, X), i * (Y + 1)) for i in range(n)]
elif kind == "comb":
    pts = [(rng.randint(0, X), i * Y) for i in range(n)]
elif kind == "stale":
    for i in range(n):
        t = i // 3
        base = t * 1000
        pts.append([(base, 100), (base + 20, 108), (base + 28, 100)][i % 3])
elif kind == "wide":
    pts = [(rng.randint(0, B), rng.randint(0, B)) for _ in range(n)]
elif kind == "corners":
    pts = [(rng.choice([0, B]), rng.choice([0, B])) for _ in range(n)]
elif kind == "diag":
    pts = [(i * X, i * Y) for i in range(n)]
elif kind == "antidiag":
    pts = [(i * X, (n - i) * Y) for i in range(n)]
elif kind == "clusters":
    c = [(rng.randint(0, B - 1000), rng.randint(0, B - 1000)) for _ in range(20)]
    for _ in range(n):
        a, b = rng.choice(c)
        pts.append((a + rng.randint(0, 100), b + rng.randint(0, 100)))
rng.shuffle(pts)
print(n, X, Y)
for a, b in pts:
    print(a, b)
