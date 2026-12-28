import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, size, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    if kind == "tall":
        n, d = size, 5
    elif kind == "wide":
        n, d = 5, size
    else:
        n, d = rng.randint(1, size), rng.randint(1, size)
    out.append("%d %d" % (n, d))
    for _ in range(n):
        base = rng.choice([0, -5, -800, -5000, -9000, 800, 5000])
        if kind == "near":
            base = rng.uniform(-3, 3)
        if kind == "low":
            base = rng.uniform(-9900, -1000)
        spread = rng.choice([0, 1, 4, 30])
        gone = 1.0 if kind == "dead" and rng.random() < 0.4 else rng.choice([0, 0, 0.3])
        row = ["-inf" if rng.random() < gone else "%.3f" % (base + rng.uniform(-1, 1) * spread) for _ in range(d)]
        out.append(" ".join(row))
print("\n".join(out))
