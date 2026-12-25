import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, kind = A[1], A[2], A[3]
rows = []
if kind in ("small", "wide", "one"):
    for _ in range(m):
        a, b = rng.randint(1, n), rng.randint(1, n)
        gr = rng.randint(1, 6) if kind == "small" else (4 if kind == "one" else rng.randint(1, 100000))
        rows.append((a, b, gr, rng.randint(1, 5) if kind == "small" else rng.randint(1, 1000)))
elif kind == "path":
    p = [1] + rng.sample(range(2, n), n - 2) + [n]
    for i in range(n - 1):
        rows.append((p[i], p[i + 1], rng.randint(1, 9), rng.randint(1, 5)))
    while len(rows) < m:
        rows.append((rng.randint(1, n), rng.randint(1, n), rng.randint(1, 9), rng.randint(1, 30)))
elif kind == "swing":
    for i in range(1, n):
        rows.append((i, i + 1, 1 if i % 2 else 100000, 1000))
elif kind == "hub":
    hub = 2
    half = m // 2
    for i in range(half):
        rows.append((1, hub, i + 1, 1000))
    for i in range(m - half):
        rows.append((hub, rng.randint(3, n - 1), rng.randint(50000, 100000), 1000))
    rows[-1] = (hub, n, 100000, 1)
elif kind == "cut":
    for _ in range(m):
        a, b = rng.randint(1, n - 1), rng.randint(1, n - 1)
        rows.append((a, b, rng.randint(1, 100000), rng.randint(1, 1000)))
elif kind == "grid":
    side = int(n ** 0.5)
    for i in range(side * side):
        if i % side + 1 < side:
            rows.append((i + 1, i + 2, rng.randint(1, 100000), rng.randint(1, 1000)))
        if i + side < side * side:
            rows.append((i + 1, i + side + 1, rng.randint(1, 100000), rng.randint(1, 1000)))
    n = side * side
    rows = rows[:m]
print(n, len(rows))
for row in rows:
    print(*row)
