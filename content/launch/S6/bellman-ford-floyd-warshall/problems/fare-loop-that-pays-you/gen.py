import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, kind = A[1], A[2], A[3]
p = [rng.randint(0, 300000) for _ in range(n + 1)]
rows = []
for _ in range(m):
    u, v = rng.randint(1, n), rng.randint(1, n)
    rows.append([u, v, rng.choice((0, rng.randint(0, 500000))) + p[u] - p[v]])
if kind == "loop":
    size = rng.randint(2, min(n, m))
    ring = rng.sample(range(1, n + 1), size)
    total = 0
    for i in range(size):
        u, v = ring[i], ring[(i + 1) % size]
        w = p[u] - p[v] - (1 if i == 0 else 0)
        rows[i] = [u, v, w]
    rng.shuffle(rows)
if kind == "mixed":
    for r in rows:
        r[2] = rng.randint(-10, 20)
print(n, m)
for r in rows:
    print(*r)
