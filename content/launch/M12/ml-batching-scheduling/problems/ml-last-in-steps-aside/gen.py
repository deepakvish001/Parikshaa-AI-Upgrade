import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    big = kind in ("full", "long", "crowd")
    m = n if big else rng.randint(1, n)
    hi, far, late = rng.choice([1, 4, 8]), rng.choice([2, 6, 12]), rng.choice([0, 4, 25])
    if kind == "full":
        hi, far, late = 5000, 100000, 10**8 // max(1, 20000 // m)
    if kind == "long":
        hi, far, late = 10, 100000, 0
    if kind == "crowd":
        hi, far, late = 3, 300, 1000
    rows = [[0, rng.randint(1, hi), rng.randint(1, far)] for _ in range(m)]
    if kind == "long":
        for r in rows:
            r[2] = 100000 - rng.randint(0, 50)
    for r, a in zip(rows, sorted(rng.randint(0, late) for _ in range(m))):
        r[0] = a
    if kind == "gaps":
        a = 0
        for r in rows:
            r[0] = a
            a += rng.choice([0, 1, 1, 9])
    limit = max(p + g for _, p, g in rows) + (rng.randint(0, 6) if kind != "roomy" else rng.randint(5, 25))
    if kind == "full":
        limit = 1000000
    if kind == "long":
        limit = 1000000
    if kind == "crowd":
        limit = 2000
    out.append("%d %d" % (m, limit))
    out += ["%d %d %d" % tuple(r) for r in rows]
print("\n".join(out))
