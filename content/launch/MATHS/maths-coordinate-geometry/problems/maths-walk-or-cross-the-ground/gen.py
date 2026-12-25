import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
B = 1000000000
def sign(v):
    return v if rng.random() < 0.5 else -v
pts = []
d = 0
if kind == "small":
    d = rng.randint(0, 8)
    pts = [(rng.randint(-8, 8), rng.randint(-8, 8)) for _ in range(n)]
elif kind == "exact":
    d = 25
    base = [(25, 0), (7, 24), (15, 20), (24, 7), (12, 13), (13, 12), (18, 18), (17, 18), (26, 0), (0, 25)]
    pts = [tuple(sign(v) for v in rng.choice(base)) for _ in range(n)]
elif kind == "zero":
    d = 0
    pts = [(rng.randint(-1, 1), rng.randint(-1, 1)) for _ in range(n)]
elif kind == "big":
    d = rng.randint(B // 2, B)
    pts = [(rng.randint(-B, B), rng.randint(-B, B)) for _ in range(n)]
elif kind == "edge":
    d = B - rng.randint(0, 1)
    pts = [(sign(d), sign(rng.randint(0, 3))) for _ in range(n)]
    pts = [p if rng.random() < 0.5 else (p[1], p[0]) for p in pts]
print(n, d)
for x, y in pts:
    print(x, y)
