import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]


def pt(r):
    return (rng.randint(-r, r), rng.randint(-r, r))


if kind == "tiny":
    pts = [pt(2) for _ in range(n)]
elif kind == "small":
    pts = [pt(5) for _ in range(n)]
elif kind == "line":
    u, v = rng.randint(-2, 2), rng.randint(1, 3)
    k = 10**4 // max(abs(u), v, 1) if n > 100 else 6
    pts = [(t * u, t * v) for t in (rng.randint(-k, k) for _ in range(n))]
elif kind == "nearline":
    pts = [(t, 2 * t) for t in (rng.randint(-5, 5) for _ in range(n - 1))] + [(1, 0)]
elif kind == "few":
    base = [pt(3) for _ in range(rng.randint(1, 3))]
    pts = [rng.choice(base) for _ in range(n)]
elif kind == "grid":
    pts = [(rng.randint(0, 49) * 200, rng.randint(0, 49) * 200) for _ in range(n)]
elif kind == "stacks":
    base = [pt(10**4) for _ in range(40)]
    pts = [rng.choice(base) for _ in range(n)]
elif kind == "same":
    p = pt(10**4)
    pts = [p] * n
elif kind == "cross":
    pts = [(t, 0) if rng.random() < 0.5 else (0, t) for t in (rng.randint(-10**4, 10**4) for _ in range(n))]
else:
    pts = [pt(10**4) for _ in range(n)]
rng.shuffle(pts)
print(n)
for p in pts:
    print(*p)
