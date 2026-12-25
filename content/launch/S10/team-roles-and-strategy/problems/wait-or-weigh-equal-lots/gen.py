import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, p, kind = A[1], A[2], A[3]
rows = []
if kind in ("tight", "broken", "big", "wide", "loose"):
    slack = {"wide": 4 * p, "loose": 20 * p}.get(kind, 2 * p)
    start = rng.randint(0, p)
    for i in range(n):
        early = rng.choice([0, 0, rng.randint(0, p), rng.randint(0, slack)])
        late = rng.choice([0, rng.randint(0, p), rng.randint(0, slack), rng.randint(0, 2 * slack)])
        rows.append((max(0, start - early), start + p + late))
        start += p + rng.choice([0, 0, 0, rng.randint(0, p // 2 + 1)])
    if kind == "broken":
        a, b = rows[n // 2]
        rows[n // 2] = (a, max(1, b - p - 1))
elif kind == "random":
    for i in range(n):
        r = rng.randint(0, 2 * n * p // 3 + 1)
        rows.append((r, r + p + rng.randint(0, n * p // 2 + 1)))
elif kind == "same":
    for i in range(n):
        rows.append((5, n * p + 5))
elif kind == "pairs":
    base = 0
    while len(rows) < n:
        rows.append((base, base + 3 * p + 2))
        rows.append((base + 1, base + p + 1))
        base += 2 * p + 1 + rng.randint(0, 1)
    rows = rows[:n]
else:
    for i in range(n):
        rows.append((i, 10**9 - i))
rng.shuffle(rows)
print(n, p)
for row in rows:
    print(*row)
