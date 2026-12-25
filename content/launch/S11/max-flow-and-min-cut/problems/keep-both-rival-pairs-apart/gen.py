import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
INF = 10**9
rows = []
if kind in ('random', 'ties', 'shared', 'apart', 'cross', 'path'):
    n = rng.randint(4, 7)
    top = 1 if kind == 'ties' else 9
    m = rng.randint(0, 4) if kind == 'apart' else rng.randint(6, 12)
    a, b, x, y = rng.sample(range(1, n + 1), 4)
    if kind == 'shared':
        x = rng.choice([a, b])
        y = rng.choice([v for v in range(1, n + 1) if v != x])
    for _ in range(m):
        u, v = rng.sample(range(1, n + 1), 2)
        rows.append((u, v, rng.randint(1, top)))
    if kind == 'cross':
        s, t = 5 if n >= 5 else 1, 6 if n >= 6 else 2
        rows = rows[:4]
        for end in (a, x):
            rows.append((end, b, rng.randint(1, 3)))
            rows.append((end, y, rng.randint(1, 9)))
    if kind == 'path':
        rows = [(i, i + 1, rng.randint(1, 9)) for i in range(1, n)]
else:
    n = 500
    a, b, x, y = 1, 2, 3, 4
    low = INF - 1000 if kind in ('heavy', 'double') else 1
    for v in range(2, n + 1):
        rows.append((rng.randint(1, v - 1), v, rng.randint(low, INF)))
    hubs = [a, b, x, y]
    spokes = 500 if kind == 'heavy' else 60
    for h in hubs:
        for v in rng.sample(range(5, n + 1), min(spokes, n - 4)):
            rows.append((h, v, rng.randint(low, INF)))
    while len(rows) < 3000:
        u, v = rng.sample(range(5, n + 1), 2)
        rows.append((u, v, rng.randint(low, INF)))
    rows = rows[:3000]
    if kind == 'double':
        x, y = a, b
    if kind == 'swap':
        x, y = y, x
    rng.shuffle(rows)
print(n, len(rows))
print(a, b, x, y)
for row in rows:
    print(*row)
