import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, kind, comps, top = A[1], A[2], A[3], A[4], A[5]
rows = []
if kind == "random":
    for _ in range(m):
        u, v = rng.sample(range(1, n + 1), 2)
        rows.append((u, v, rng.randint(1, comps), rng.randint(1, top)))
elif kind == "path":
    for i in range(1, min(n, m + 1)):
        rows.append((i, i + 1, 1 + (i % comps), top))
    while len(rows) < m:
        u, v = rng.sample(range(1, n + 1), 2)
        rows.append((u, v, 1, rng.randint(1, top)))
elif kind == "hub":
    half = m // 2
    for i in range(1, half + 1):
        rows.append((1, 2, i, rng.randint(1, 5)))
    for i in range(m - half):
        rows.append((2, 3 + i % (n - 2), rng.randint(1, half), rng.randint(1, top)))
elif kind == "star":
    for i in range(m):
        rows.append((2, 1 if i == 0 else 3 + (i - 1) % (n - 2), i + 1, rng.randint(1, top)))
elif kind == "bounce":
    rows.append((1, 2, 1, 1))
    rows.append((2, 3, 1, 1))
    k = 3
    while len(rows) < m:
        rows.append((2, 3 + (k % (n - 2)), 2 + rng.randrange(comps), rng.randint(1, top)))
        k += 1
    rows = rows[:m]
else:
    for i in range(1, n):
        if len(rows) < m:
            rows.append((rng.randint(max(1, i - 2), i), i + 1, rng.randint(1, comps), rng.randint(1, top)))
    while len(rows) < m:
        u, v = rng.sample(range(1, n + 1), 2)
        rows.append((u, v, rng.randint(1, comps), top))
rng.shuffle(rows)
print(n, len(rows))
for row in rows:
    print(*row)
