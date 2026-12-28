import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, m, dim, kind = A[0], A[1], A[2], A[3], A[4], A[5]
out = [str(t)]
for _ in range(t):
    full = kind == "full"
    a = n if full else rng.randint(1, n)
    b = m if full else rng.randint(1, m)
    c = dim if full else rng.randint(1, dim)
    heat = 0.001 if kind == "cold" else rng.choice([0.05, 0.1, 0.5, 1.0, 5.0])
    many = {"none": 10 ** 6, "many": 2, "full": max(1, n * 2 // 3)}.get(kind, max(2, a))
    base = rng.randint(0, 10 ** 8)
    ida = [base + rng.randint(1, many) for _ in range(a)]
    idb = [base + rng.randint(1, many) for _ in range(b)]
    if kind == "none":
        idb = [v + 10 ** 7 for v in idb]
    out.append("%d %d %d %.3f" % (a, b, c, heat))
    out.append(" ".join(map(str, ida)))
    out.append(" ".join(map(str, idb)))
    for _ in range(a + b):
        size = rng.choice([1, 3, 10])
        row = [round(rng.uniform(-size, size), 2) for _ in range(c)]
        if sum(v * v for v in row) < 0.3:
            row[rng.randrange(c)] = rng.choice([-1.0, 1.0])
        out.append(" ".join("%.2f" % v for v in row))
print("\n".join(out))
