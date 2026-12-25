import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]


def v(r):
    return [rng.randint(-r, r) for _ in range(3)]


if kind == "tiny":
    pts = [v(2) for _ in range(n)]
elif kind == "small":
    pts = [v(30) for _ in range(n)]
elif kind == "line":
    d = v(5)
    pts = [[t * c for c in d] for t in (rng.randint(-50, 50) for _ in range(n))]
elif kind == "flat":
    pts = [v(9)[:2] + [0] for _ in range(n)]
elif kind == "axes":
    pts = []
    for _ in range(n):
        p = [0, 0, 0]
        p[rng.randrange(3)] = rng.randint(-20, 20)
        pts.append(p)
elif kind == "max":
    pts = [[rng.choice([-1, 1]) * (10**4 - rng.randint(0, 3)) for _ in range(3)] for _ in range(n)]
elif kind == "skew":
    pts = [[10**4 - rng.randint(0, 9), 10**4 - rng.randint(0, 9), rng.randint(-10**4, 10**4)] for _ in range(n)]
elif kind == "values":
    pts = [v(10**4) for _ in range(n)]
else:
    pts = [v(10**4) for _ in range(n)]
print(n)
for p in pts:
    print(*p)
