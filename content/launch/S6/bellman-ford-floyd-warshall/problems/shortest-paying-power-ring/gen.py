import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, kind = A[1], A[2], A[3]
rows = []
if kind == "ring":
    for i in range(1, n + 1):
        rows.append((i, i % n + 1, -1 if i == n else 0))
    while len(rows) < m:
        rows.append((rng.randint(1, n), rng.randint(1, n), 1000000))
elif kind == "small":
    for _ in range(m):
        rows.append((rng.randint(1, n), rng.randint(1, n), rng.randint(-4, 9)))
else:
    p = [rng.randint(0, 300000) for _ in range(n + 1)]
    for i in range(1, n + 1):
        rows.append((i, i % n + 1, p[i] - p[i % n + 1]))
    u, v, w = rows[0]
    rows[0] = (u, v, w - 1)
    while len(rows) < m:
        u, v = rng.randint(1, n), rng.randint(1, n)
        rows.append((u, v, rng.randint(1000, 500000) + p[u] - p[v]))
rng.shuffle(rows)
print(n, len(rows))
for r in rows:
    print(*r)
