import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
rows = []
if kind in ("small", "equal", "zero", "rich", "poor"):
    total = 0
    for i in range(n):
        t = rng.randint(1, 6)
        d = 7 if kind == "equal" else rng.randint(1, 4 * n)
        s = rng.randint(0, min(t, 3))
        c = 2 if kind == "equal" else rng.randint(1, 6)
        rows.append((t, d, s, c))
        total += s * c
    budget = 0 if kind == "zero" else total + 3 if kind == "rich" else rng.randint(0, total // 3 + 2) if kind == "poor" else rng.randint(0, total + 1)
elif kind == "big":
    for i in range(n):
        t = rng.randint(1, 10000)
        rows.append((t, rng.randint(1, 5000 * n), rng.randint(0, t), rng.randint(1, 100000)))
    budget = rng.randint(10**10, 10**12)
elif kind == "dear":
    for i in range(n):
        rows.append((10000, 1 + i, 9000, rng.randint(90000, 100000)))
    budget = 10**13
elif kind == "late":
    for i in range(n):
        rows.append((10000, rng.randint(1, 1000), rng.randint(0, 20), rng.randint(1, 100000)))
    budget = 10**7
else:
    for i in range(n):
        t = rng.randint(5000, 10000)
        rows.append((t, 4000 * (i + 1), t // 2, 100000 - i))
    budget = 10**14
rng.shuffle(rows)
print(n, budget)
for row in rows:
    print(*row)
