import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, q, items, days, kind = A[0], A[1], A[2], A[3], A[4], A[5], A[6]
out = [str(t)]
for _ in range(t):
    full = kind in ("full", "one", "many")
    a, b = (n, q) if full else (rng.randint(1, n), rng.randint(1, q))
    pool = [rng.randint(1, 99999) for _ in range(items)] if full else rng.sample(range(1, 3 * items + 2), items)
    out.append("%d %d %d" % (a, b, rng.choice([-1, 0, 7, 9999])))
    rows = []
    for _ in range(a):
        start = rng.randint(0, days)
        late = 0 if kind == "quick" else rng.randint(0, days if rng.random() < 0.5 else 1 + days // 8)
        rows.append((rng.choice(pool), start, min(999999, start + late)))
    if kind == "back":
        rows.sort(key=lambda r: -r[2])
    for r in rows:
        out.append("%d %d %d %d" % (r + (rng.randint(0, 9999 if full else 99),)))
    for _ in range(b):
        name = rng.choice(pool)
        if rng.random() < 0.12:
            name = min(99999, max(1, name + rng.choice([-1, 1])))
        day = rng.choice(rows)[2] - rng.randint(0, 1) if rng.random() < 0.3 else rng.randint(0, min(999999, days * 2))
        out.append("%d %d" % (name, max(0, day)))
print("\n".join(out))
