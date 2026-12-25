import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
INF = 10**9
rows = []
if kind in ('random', 'ties', 'sparse', 'direct', 'alone'):
    n = rng.randint(2, 9)
    top = 2 if kind == 'ties' else 4
    pay = [0] + [rng.randint(1, 3 if kind == 'ties' else 9) for _ in range(n - 2)] + [0]
    m = rng.randint(0, 6) if kind == 'sparse' else rng.randint(n, 3 * n)
    for _ in range(m):
        u, v = rng.sample(range(1, n + 1), 2)
        rows.append((u, v, rng.randint(1, top)))
    if kind == 'direct':
        rows.append((1, n, rng.randint(1, 3)))
    if kind == 'alone':
        rows = [r for r in rows if n not in r[:2]]
elif kind == 'layers':
    n = rng.randint(6, 10)
    w = 2
    mids = list(range(2, n))
    pay = [0] + [rng.randint(1, 9) for _ in mids] + [0]
    level = {v: rng.randint(1, 3) for v in mids}
    level[1] = 0
    level[n] = 4
    for u in range(1, n + 1):
        for v in range(u + 1, n + 1):
            gap = abs(level[u] - level[v])
            if gap and rng.random() < 0.7 / gap:
                rows.append((u, v, gap if rng.random() < 0.85 else gap + 1))
else:
    n = 500
    big = kind in ('wide', 'two')
    pay = [0] + [rng.randint(INF - 1000, INF) if big else rng.randint(1, INF) for _ in range(n - 2)] + [0]
    step = 10**8 if kind == 'long' else 1
    order = list(range(2, n))
    rng.shuffle(order)
    width = {'wide': 249, 'two': 2, 'long': 3, 'mid': 25, 'mesh': 40}[kind]
    layers = [[1]] + [order[i:i + width] for i in range(0, len(order), width)] + [[n]]
    for a, b in zip(layers, layers[1:]):
        for v in b:
            rows.append((rng.choice(a), v, step))
        for u in a:
            rows.append((u, rng.choice(b), step))
    while len(rows) < 5000:
        i = rng.randrange(len(layers) - 1)
        rows.append((rng.choice(layers[i]), rng.choice(layers[i + 1]), step))
    rows = rows[:5000]
    rng.shuffle(rows)
print(n, len(rows))
print(*pay)
for u, v, t in rows:
    if rng.random() < 0.5:
        u, v = v, u
    print(u, v, t)
