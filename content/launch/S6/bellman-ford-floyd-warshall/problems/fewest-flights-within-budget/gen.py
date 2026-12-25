import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, kind, k = A[1], A[2], A[3], A[4]
rows = []
if kind == "dense":
    for _ in range(m):
        rows.append((rng.randint(1, n), rng.randint(1, n), rng.randint(1, 100)))
    budget = 0
elif kind == "chain":
    for i in range(n - 1, 0, -1):
        rows.append((i, i + 1, 1))
    while len(rows) < m:
        u = rng.randint(2, n)
        rows.append((u, rng.randint(1, u), 5))
    budget = n
else:
    for _ in range(m):
        rows.append((rng.randint(1, n), rng.randint(1, n), rng.randint(-4, 12)))
    budget = rng.randint(-6, 20)
print(n, len(rows), budget, k)
for r in rows:
    print(*r)
