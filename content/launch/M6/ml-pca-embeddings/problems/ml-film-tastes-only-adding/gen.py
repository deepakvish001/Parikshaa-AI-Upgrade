import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, size, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    m = size if kind == "full" else rng.randint(1, size)
    n = size * 2 // 3 if kind == "full" else rng.randint(1, size)
    k = 8 if kind == "full" else rng.randint(1, 4)
    steps = 60 if kind == "full" else rng.randint(0, 12)
    eps = rng.choice(["1", "0.25", "0.01"]) if kind == "bigeps" else "0.000000001"
    base = [[rng.randint(1, 3) if rng.random() < 0.5 else 0 for _ in range(n)] for _ in range(2)]
    out.append("%d %d %d %d %s" % (m, n, k, steps, eps))
    for _ in range(m):
        a, b = rng.randint(0, 3), rng.randint(0, 3)
        if kind == "holes" and rng.random() < 0.3:
            row = [0] * n
        elif kind == "tastes":
            row = [a * x + b * y for x, y in zip(*base)]
        else:
            row = [rng.randint(0, 5 if kind != "wide" else 20) for _ in range(n)]
        out.append(" ".join(map(str, row)))
    for rows, cols in ((m, k), (k, n)):
        for _ in range(rows):
            out.append(" ".join("0" if kind == "holes" and rng.random() < 0.15 else "%.3f" % rng.uniform(0.1, 2) for _ in range(cols)))
print("\n".join(out))
