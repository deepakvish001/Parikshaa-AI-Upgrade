import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    full = kind in ("full", "apart")
    m = n if full else rng.randint(1, n)
    kinds = 1 if kind == "apart" else rng.choice([1, 2, 3])
    limit = rng.choice([30, 45, 50, 60]) if full else rng.choice([0, 20, 25, 33, 50, 60, 100])
    most = 5000 if full else rng.randint(1, m + 1)
    floor = 0.05 if full else rng.choice([0.0, 0.2, 0.5])
    if kind == "cap":
        most, floor = rng.randint(1, 3), 0.0
    out.append("%d %.2f %d %d" % (m, floor, limit, most))
    homes = [(rng.randint(0, 9000), rng.randint(0, 9000)) for _ in range(max(1, m // 8))]
    for i in range(m):
        if kind == "apart":
            a, b = 130 * (i % 75), 130 * (i // 75)
            c, e = a + rng.randint(60, 125), b + rng.randint(60, 125)
            s = rng.randint(1000, 10000) / 10000
        elif kind == "full":
            h = rng.choice(homes)
            a, b = h[0] + rng.randint(0, 250), h[1] + rng.randint(0, 250)
            c, e = a + rng.randint(200, 700), b + rng.randint(200, 700)
            s = rng.randint(0, 10000) / 10000
        elif kind == "chain":
            a, b, c, e = 5 * i, 0, 5 * i + 10, 10
            s = rng.randint(0, 100) / 100
        else:
            a, b = rng.randint(0, 5), rng.randint(0, 5)
            c, e = a + rng.randint(1, 6), b + rng.randint(1, 6)
            s = rng.randint(0, 10) / 10
        out.append("%d %d %d %d %.4f %d" % (a, b, c, e, s, rng.randrange(kinds)))
print("\n".join(out))
