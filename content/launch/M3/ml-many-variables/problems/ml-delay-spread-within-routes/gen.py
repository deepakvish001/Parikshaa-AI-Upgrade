import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, s, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    m = s if kind in ("full", "many") else rng.randint(1, s)
    R = {"full": 200, "many": s}.get(kind) or rng.randint(1, max(1, s))
    base = rng.randint(900000, 990000) if kind == "far" else rng.randint(-50, 50)
    homes = [base + rng.randint(-200, 200) / 10 for _ in range(R + 1)]
    rows = []
    for _ in range(m):
        r = rng.randint(1, R)
        c = rng.choice([0, 1, 1, 2, 3, 50]) if kind != "full" else rng.randint(0, 100000)
        v = 0.0 if c == 1 or kind == "flat" else rng.randint(0, 40000) / 1000
        x = base if kind == "flat" else homes[r] + rng.randint(-3000, 3000) / 1000
        if c == 0:
            x, v = rng.randint(-999, 999), rng.randint(0, 99)
        rows.append([r, c, x, v])
    if sum(row[1] for row in rows) == 0:
        rows[0][1:] = [1, base, 0]
    out.append("%d %d" % (R, m))
    out += ["%d %d %.3f %.3f" % tuple(row) for row in rows]
print("\n".join(out))
