import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, kind = A[1], A[2], A[3]
rows = []
if kind == "ring":
    for i in range(1, n + 1):
        rows.append((i, i % n + 1, -10000))
    while len(rows) < m:
        rows.append((rng.randint(1, n), rng.randint(1, n), 10000))
elif kind == "small":
    for _ in range(m):
        rows.append((rng.randint(1, n), rng.randint(1, n), rng.randint(-20, 25)))
else:
    p = [rng.randint(0, 3000) for _ in range(n + 1)]
    for _ in range(m):
        u, v = rng.randint(1, n), rng.randint(1, n)
        rows.append((u, v, rng.randint(-300, 3000) + p[u] - p[v]))
rng.shuffle(rows)
print(n, len(rows))
for r in rows:
    print(*r)
