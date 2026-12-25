import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, kind = A[1], A[2], A[3]
ready, last, rows = [], [], []
if kind == "tiny":
    ready = [rng.randint(0, 3) for _ in range(n)]
    last = [a + rng.randint(1, 5) for a in ready]
    for _ in range(m):
        rows.append((rng.choice((1, 1, 2)), rng.randint(1, n), rng.randint(1, n), rng.randint(0, 3)))
elif kind == "chain":
    ready = [0] * n
    last = [10**9] * n
    for i in range(n - 1, 0, -1):
        rows.append((1, i, i + 1, 900000))
    while len(rows) < m:
        i = rng.randint(1, n - 1)
        rows.append((2, i, i + 1, 1000000))
else:
    base = [rng.randint(0, 10**6) for _ in range(n)]
    ready = [rng.randint(0, x) if rng.random() < 0.3 else 0 for x in base]
    last = [x + rng.randint(0, 10**6) for x in base]
    for _ in range(m):
        u, v = rng.randint(1, n), rng.randint(1, n)
        gap = base[v - 1] - base[u - 1]
        if gap >= 0 and rng.random() < 0.6:
            rows.append((1, u, v, min(10**6, rng.randint(max(0, gap - 1000), gap))))
        else:
            rows.append((2, u, v, min(10**6, max(0, gap) + rng.randint(0, 1000))))
print(n, len(rows))
print(*ready)
print(*last)
for r in rows:
    print(*r)
