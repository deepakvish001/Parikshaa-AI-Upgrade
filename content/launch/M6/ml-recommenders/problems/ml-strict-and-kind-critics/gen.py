import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, m, q, kind = A[0], A[1], A[2], A[3], A[4], A[5]
out = [str(t)]
for c in range(t):
    if kind == "full":
        u, f, asks, k = n, m, q, rng.choice([7, 20, 45])
    else:
        u, f, asks, k = rng.randint(1, n), rng.randint(1, m), rng.randint(1, q), rng.randint(1, 4)
    fill = {"sparse": 0.35, "dense": 0.85, "full": 0.55}.get(kind, 0.6)
    taste = [[rng.gauss(0, 1) for _ in range(2)] for _ in range(u)]
    film = [[rng.gauss(0, 1) for _ in range(2)] for _ in range(f)]
    level = [rng.choice([1.8, 2.5, 3.2, 4.0, 4.5]) for _ in range(u)]
    rows = []
    for i in range(u):
        flat = kind == "flat" and rng.random() < 0.4
        silent = kind in ("sparse", "flat") and rng.random() < 0.15
        row = []
        for j in range(f):
            v = min(5, max(1, round(level[i] + 0.8 * sum(a * b for a, b in zip(taste[i], film[j])) + rng.gauss(0, 0.4))))
            if flat:
                v = round(level[i])
            row.append(0 if silent or rng.random() > fill else v)
        rows.append(row)
    if not any(map(any, rows)):
        rows[0][0] = rng.randint(1, 5)
    empty = [(i, j) for i in range(u) for j in range(f) if rows[i][j] == 0]
    if not empty:
        rows[-1].pop()
        rows[-1].append(0)
        if not any(map(any, rows)):
            u, rows = u + 1, rows + [[3] * f]
        empty = [(i, j) for i in range(u) for j in range(f) if rows[i][j] == 0]
    out.append("%d %d %d %d" % (u, f, asks, k))
    out += [" ".join(map(str, row)) for row in rows]
    out += ["%d %d" % rng.choice(empty) for _ in range(asks)]
print("\n".join(out))
