import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
big = 10**9
k = rng.randint(1, n)
px, py = rng.randint(-5, 5), rng.randint(-5, 5)
pts = []
if kind == "small":
    pts = [(rng.randint(-8, 8), rng.randint(-8, 8)) for _ in range(n)]
elif kind == "same":
    q = (rng.randint(-4, 4), rng.randint(-4, 4))
    pts = [q if rng.random() < 0.7 else (px, py) for _ in range(n)]
elif kind == "ring":
    base = [(3, 4), (4, 3), (-5, 0), (0, 5), (5, 1), (4, 4), (-3, -4)]
    pts = [(px + a, py + b) for a, b in (rng.choice(base) for _ in range(n))]
elif kind == "huge":
    pts = [(rng.randint(-big, big), rng.randint(-big, big)) for _ in range(n)]
    px, py = rng.randint(-big, big), rng.randint(-big, big)
elif kind == "corner":
    px, py = -big, -big
    pts = [(big - rng.randint(0, 3), big - rng.randint(0, 3)) for _ in range(n)]
else:
    px, py = 0, 0
    m = rng.randint(9 * 10**8, big)
    pts = [(m, 1)] + [(rng.choice([-m, m]), rng.choice([-1, 1])) for _ in range(n - 1)]
    k = n // 2 + 1
print(n, k)
print(px, py)
for p in pts:
    print(*p)
