import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
if kind in ("big", "wide", "huge", "tiny_rate", "exact", "apart"):
    if kind == "big":
        b = [(rng.randint(-10**6, 10**6), rng.randint(0, 1000), rng.randint(1, 1000)) for _ in range(n)]
    elif kind == "wide":
        b = [(rng.randint(-1000, 1000), rng.randint(900000, 10**6), rng.randint(1, 1000)) for _ in range(n)]
    elif kind == "huge":
        b = [(rng.randint(-10**6, 10**6), 0, 1000) for _ in range(n)]
    elif kind == "tiny_rate":
        b = [(rng.randint(-10**6, 10**6), rng.randint(0, 10**6), 1) for _ in range(n)]
    elif kind == "apart":
        b = [(10**6 if i % 2 else -10**6, rng.randint(0, 10), 1000) for i in range(n)]
    else:
        b = [(-10**6, 0, 1000) if i % 2 else (10**6, 0, 1000) for i in range(n)]
else:
    top = 3 if kind == "zero_reach" else 6
    b = [(rng.randint(-10, 10), 0 if kind == "zero_reach" else rng.randint(0, 5), rng.randint(1, top)) for _ in range(n)]
    if kind == "same":
        b = [(b[0][0], rng.randint(0, 5), rng.randint(1, 4)) for _ in range(n)]
def cost(x):
    return sum(r * max(0, abs(x - p) - g) for p, g, r in b)
pts = sorted(p for p, g, r in b)
if n <= 1000:
    cands = [p + s * g for p, g, r in b for s in (-1, 1)]
    low = min(cost(x) for x in cands)
else:
    low = cost(pts[n // 2])
if kind == "exact":
    budget = 10**15
elif kind == "huge":
    budget = 10**15 - rng.randint(0, 1000)
elif kind == "apart":
    budget = low + rng.randint(0, 5) * 1000
elif kind == "none":
    budget = max(0, low - 1)
elif kind == "tight":
    budget = low
elif kind in ("small", "zero_reach", "same"):
    budget = max(0, low + rng.randint(-3, 30))
else:
    budget = low + rng.randint(0, 10**9)
budget = max(0, min(10**15, budget))
print(n, budget)
for t in b:
    print(*t)
