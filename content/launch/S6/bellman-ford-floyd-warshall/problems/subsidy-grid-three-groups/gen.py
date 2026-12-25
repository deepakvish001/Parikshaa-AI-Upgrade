import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, kind = A[1], A[2], A[3]
p = [rng.randint(0, 300000) for _ in range(n + 1)]
rows = []
if kind == "tail":
    rows.append((1, 2, 5))
    rows.append((2, 2, -1))
    for i in range(2, n):
        rows.append((i, i + 1, rng.randint(1, 100)))
while len(rows) < m:
    u, v = rng.randint(1, n), rng.randint(1, n)
    if kind == "mixed":
        rows.append((u, v, rng.randint(-5, 15)))
    else:
        rows.append((u, v, rng.randint(0, 500000) + p[u] - p[v]))
rng.shuffle(rows)
print(n, len(rows))
for r in rows:
    print(*r)
