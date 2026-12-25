import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

# Extra modes (the third argument):
# "all-zero": every ring totals exactly zero; "past-power": the only paying ring has 65 trades;
# "apart": the short paying ring cannot be reached from zone 1; "copies": dear copies follow each cheap trade;
# "shadowed": a long cheaper chain hides the direct trade of a 2-trade paying ring.
if A[3] in ("all-zero", "past-power", "apart", "copies", "shadowed"):
    n, m, mode = A[1], A[2], A[3]
    zones = list(range(1, n + 1))
    rng.shuffle(zones)
    def loop(part, total):
        return [(u, part[(i + 1) % len(part)], total if i == 0 else 0) for i, u in enumerate(part)]
    if mode == "shadowed":
        u, v = n - 1, n
        path = [u] + list(range(1, 21)) + [v]
        rows = [(a, b, -1) for a, b in zip(path, path[1:])] + [(u, v, 0), (v, u, -1)]
        while len(rows) < m:
            rows.append((rng.randint(1, n), rng.randint(1, n), 10**6))
    elif mode == "all-zero":
        p = [rng.randint(0, 300000) for _ in range(n + 1)]
        rows = []
        while len(rows) < m:
            u, v = rng.randint(1, n), rng.randint(1, n)
            rows.append((u, v, p[u] - p[v]))
    elif mode == "past-power":
        rows = loop(zones[:65], -1)
        while len(rows) < m:
            rows.append((rng.randint(1, n), rng.randint(1, n), 10**6))
    elif mode == "apart":
        near = [1] + [z for z in zones if z != 1][:59]
        far = [z for z in zones if z not in near]
        rows = loop(near[:40], -1) + loop(far[:3], -1)
        while len(rows) < m:
            part = near if rng.random() < 0.6 else far
            rows.append((rng.choice(part), rng.choice(part), 10**6))
    else:
        rows = loop(zones[:9], -5)
        dear = [(u, v, 10**6) for u, v, _ in rows]
        while len(rows) + len(dear) < m:
            rows.append((rng.randint(1, n), rng.randint(1, n), 10**6))
        print(n, m)
        for r in rows + dear:
            print(*r)
        sys.exit()
    rng.shuffle(rows)
    print(n, len(rows))
    for r in rows:
        print(*r)
    sys.exit()

n, m, kind = A[1], A[2], A[3]
rows = []
if kind == "ring":
    for i in range(1, n + 1):
        rows.append((i, i % n + 1, -1 if i == n else 0))
    while len(rows) < m:
        rows.append((rng.randint(1, n), rng.randint(1, n), 1000000))
elif kind == "small":
    for _ in range(m):
        rows.append((rng.randint(1, n), rng.randint(1, n), rng.randint(-4, 9)))
else:
    p = [rng.randint(0, 300000) for _ in range(n + 1)]
    for i in range(1, n + 1):
        rows.append((i, i % n + 1, p[i] - p[i % n + 1]))
    u, v, w = rows[0]
    rows[0] = (u, v, w - 1)
    while len(rows) < m:
        u, v = rng.randint(1, n), rng.randint(1, n)
        rows.append((u, v, rng.randint(1000, 500000) + p[u] - p[v]))
rng.shuffle(rows)
print(n, len(rows))
for r in rows:
    print(*r)
