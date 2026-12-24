import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, kind = A[1], A[2], A[3]
p = [rng.randint(0, 300000) for _ in range(n + 1)]
rows = []
if kind == "back":
    p = [0] * (n + 1)
    for i in range(n - 1, 0, -1):
        rows.append((i, i + 1, -rng.randint(1, 1000)))
while len(rows) < m:
    u, v = rng.randint(1, n), rng.randint(1, n)
    if kind == "back":
        if u > v:
            u, v = v, u
        if u == v:
            continue
        rows.append((u, v, 900000))
    else:
        rows.append((u, v, rng.choice((0, 1, rng.randint(0, 600000))) + p[u] - p[v]))
print(n, len(rows))
for r in rows:
    print(*r)
