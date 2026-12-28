import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, copies, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    full = kind == "full"
    m = n if full else rng.randint(1, n)
    pivot = rng.choice([0, 25, 30, 50, 99, rng.randint(0, 99)])
    out.append("%d %d %d" % (m, copies if full else rng.randint(1, copies), pivot))
    for _ in range(m):
        d, mo, y = rng.randint(1, 28), rng.randint(1, 12), rng.randint(1900, 2099)
        r = rng.random()
        if kind == "leap" or r < 0.15:
            d, mo = rng.choice([(29, 2), (2, 29), (28, 2), (1, 3), (30, 2), (31, 12), (3, 1)])
            y = rng.choice([1900, 2000, 1904, 1999, 2024, 2023, 2096, 0, 4, 99, 100, 2100])
        elif kind == "wild" and r < 0.6:
            d, mo, y = rng.randint(-10, 100), rng.randint(-10, 40), rng.choice([rng.randint(-10, 9999), rng.randint(1890, 2110)])
        elif kind == "ends" or r < 0.4:
            d, mo = rng.randint(28, 32), rng.randint(0, 13)
        if rng.random() < 0.35:
            d, mo = mo, d
        if rng.random() < 0.3 and y >= 1900:
            y %= 100
        if kind == "pivot":
            y = max(0, min(99, pivot + rng.randint(-1, 1)))
        out.append("%d %d %d" % (d, mo, y))
print("\n".join(out))
