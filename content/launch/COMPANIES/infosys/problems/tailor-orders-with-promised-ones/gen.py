import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
print(n)
rows = []
if kind == "small":
    for _ in range(n):
        rows.append((rng.randint(1, 6), rng.randint(1, 20), 1 if rng.random() < 0.25 else 0))
elif kind == "nofix":
    for _ in range(n):
        rows.append((rng.randint(1, 6), rng.randint(1, 15), 0))
elif kind == "allfix":
    for _ in range(n):
        rows.append((rng.randint(1, 3), rng.randint(n, 3 * n), 1))
elif kind == "big":
    for _ in range(n):
        rows.append((rng.randint(1, 10) if rng.random() < 0.7 else rng.randint(4, 12), rng.randint(5, 25), 1 if rng.random() < 0.2 else 0))
elif kind == "random":
    for _ in range(n):
        rows.append((rng.randint(1, 1000), rng.randint(10**5, 10**7), 1 if rng.random() < 0.02 else 0))
elif kind == "evict":
    h = n // 2
    rows = [(1, h, 0) for _ in range(h)] + [(1, h, 0) for _ in range(n - h)]
    rng.shuffle(rows)
elif kind == "late":
    h = n // 2
    rows = [(rng.randint(1, 5), 3 * h, 0) for _ in range(h)]
    rows += [(10000, 3 * h + 10000 * ((n - h) // 2), 1) for _ in range(n - h)]
elif kind == "loose":
    rows = [(rng.randint(1, 100), 10**7, rng.randint(0, 1)) for _ in range(n)]
else:
    rows = [(rng.randint(1, 10000), rng.randint(1, 10**5), 0) for _ in range(n)]
for r in rows:
    print(*r)
