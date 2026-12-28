import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, dim, m, kind = A[0], A[1], A[2], A[3], A[4], A[5]
out = [str(t)]
for _ in range(t):
    full = kind == "full"
    rows = n if full else rng.randint(2, n)
    c = dim if full else rng.randint(1, dim)
    many = m if full else rng.randint(1, m)
    gap = rng.choice([0.5, 1.0, 2.5, 6.0]) if kind != "wide" else 50.0
    size = {"far": 100, "same": 1, "full": 3}.get(kind, 4)
    out.append("%d %d %d %.2f" % (rows, c, many, gap))
    for _ in range(rows):
        if kind in ("same", "hub"):
            out.append(" ".join("%.2f" % rng.randint(-size, size) for _ in range(c)))
        else:
            out.append(" ".join("%.2f" % rng.uniform(-size, size) for _ in range(c)))
    for _ in range(many):
        a = 0 if kind == "hub" else rng.randrange(rows)
        b = (a + rng.randint(1, rows - 1)) % rows
        if rng.random() < 0.5:
            a, b = b, a
        out.append("%d %d %d" % (a, b, 1 if rng.random() < 0.4 else 0))
print("\n".join(out))
