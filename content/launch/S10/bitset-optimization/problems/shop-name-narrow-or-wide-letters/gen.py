import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
if kind == "random":
    top = 12 if n <= 20 else 1000
    w = [(rng.randint(1, top), rng.randint(1, top)) for _ in range(n)]
elif kind == "same":
    w = []
    for _ in range(n):
        x = rng.randint(1, 1000)
        w.append((x, x))
elif kind == "even":
    w = [(2 * rng.randint(1, 6), 2 * rng.randint(1, 6)) for _ in range(n)]
elif kind == "big":
    w = [(rng.randint(1, 5), rng.randint(900, 1000)) for _ in range(n)]
    w = [p if rng.random() < 0.5 else (p[1], p[0]) for p in w]
else:
    w = [(1, 1000) if i % 2 else (1000 - rng.randint(0, 40), 1) for i in range(n)]
lo = sum(min(p) for p in w)
hi = sum(max(p) for p in w)
mode = A[3] if len(A) > 3 else "mid"
if mode == "low":
    g = rng.randint(1, lo)
elif mode == "high":
    g = hi + rng.randint(0, 50)
else:
    g = rng.randint(lo, hi)
    if kind == "even":
        g |= 1
g = max(1, min(g, 10**6))
print(n, g)
for p in w:
    print(*p)
