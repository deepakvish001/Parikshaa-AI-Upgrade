import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
M = 10**6
rows = []
if kind in ('random', 'zero', 'tight', 'loose', 'split', 'broken'):
    n = rng.randint(2, 5)
    m = rng.randint(1, 6)
    for _ in range(m):
        u, v = sorted(rng.sample(range(1, n + 1), 2))
        lo = rng.randint(0, 3)
        hi = rng.randint(lo, 3)
        if kind == 'zero':
            lo = 0
        if kind == 'tight':
            hi = lo = rng.randint(0, 2)
        if kind == 'loose':
            hi = 3
            lo = rng.randint(0, 2)
        rows.append((u, v, lo, hi))
    if kind in ('split', 'broken'):
        n = 5
        k = rng.randint(1, 3)
        rows = [(1, 2, rng.randint(0, k), 3), (1, 3, rng.randint(0, 1), 3), (2, 3, 0, rng.randint(0, 3)),
                (2, 4, 0, 3), (3, 4, rng.randint(1, 3), 3), (4, 5, 0, 3)]
        if kind == 'broken':
            rows[5] = (4, 5, 0, rng.randint(0, 2))
else:
    n = 200
    flow = {}
    pool = [(i, i + 1) for i in range(1, n)]
    while len(pool) < 1000:
        u, v = sorted(rng.sample(range(1, n + 1), 2))
        pool.append((u, v))
    out = {}
    for i, (u, v) in enumerate(pool):
        out.setdefault(u, []).append(i)
    used = [0] * len(pool)
    for _ in range(300):
        at, amount = 1, rng.randint(1, M // 600)
        while at != n:
            i = rng.choice(out[at]) if rng.random() < 0.8 or kind == 'long' else max(out[at], key=lambda j: pool[j][1])
            used[i] += amount
            at = pool[i][1]
    for (u, v), f in zip(pool, used):
        lo, hi = f // 2, M
        if kind == 'tight':
            lo = hi = f
        if kind == 'narrow':
            lo, hi = rng.randint(0, f), f
        if kind == 'sparse':
            lo, hi = (f if rng.random() < 0.1 else 0), M
        if kind == 'long':
            lo, hi = f, M
        rows.append((u, v, lo, hi))
    if kind == 'broken':
        i = max(range(len(rows)), key=lambda j: rows[j][2])
        u, v = rows[i][:2]
        rows = [(a, b, c, min(d, rows[i][2] // 3)) if a == u else (a, b, c, d) for a, b, c, d in rows]
        rows = [(a, b, min(c, d), d) for a, b, c, d in rows]
        j = next(j for j in range(len(rows)) if rows[j][1] == u) if u > 1 else None
        if j is not None:
            rows[j] = (rows[j][0], u, M, M)
    if kind == 'big':
        rows = [(1, i, M, M) for i in range(2, 200)] + [(i, 200, M, M) for i in range(2, 200)]
    rng.shuffle(rows)
print(n, len(rows))
for row in rows:
    print(*row)
