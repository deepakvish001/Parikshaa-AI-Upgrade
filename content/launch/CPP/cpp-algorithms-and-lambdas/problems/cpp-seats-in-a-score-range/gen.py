import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
top = {"small": 6, "same": 0, "wide": 100000, "far": 100000}.get(kind, 20)
if kind == "same":
    s = [rng.randint(0, 5)] * n
    top = 6
else:
    s = sorted((rng.randint(0, top) for _ in range(n)), reverse=True)
print(n, q)
print(*s)
for _ in range(q):
    if kind == "far":
        lo, hi = 0, 100000 - rng.randint(0, 3)
    else:
        a = rng.choice(s) if rng.random() < 0.5 else rng.randint(0, top)
        b = rng.choice(s) if rng.random() < 0.5 else rng.randint(0, top)
        lo, hi = min(a, b), max(a, b)
        if rng.random() < 0.25:
            hi = lo
    print(lo, hi)
