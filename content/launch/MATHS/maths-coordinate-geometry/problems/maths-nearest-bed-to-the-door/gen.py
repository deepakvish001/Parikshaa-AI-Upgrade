import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
B = 500000000
px = py = 0
pts = []
if kind == "small":
    px, py = rng.randint(-2, 2), rng.randint(-2, 2)
    pts = [(rng.randint(-4, 4), rng.randint(-4, 4)) for _ in range(n)]
elif kind == "ring":
    ring = [(3, 4), (4, 3), (5, 0), (0, 5), (-3, -4), (-5, 0), (7, 0), (1, 6)]
    pts = [rng.choice(ring) for _ in range(n)]
elif kind == "same":
    p = (rng.randint(-3, 3), rng.randint(-3, 3))
    pts = [p] * n
elif kind == "big":
    px, py = rng.randint(-B, B), rng.randint(-B, B)
    pts = [(rng.randint(-B, B), rng.randint(-B, B)) for _ in range(n)]
elif kind == "close":
    px = -B
    pts = [(B, rng.randint(-3, 3)) for _ in range(n)]
print(n, px, py)
for x, y in pts:
    print(x, y)
