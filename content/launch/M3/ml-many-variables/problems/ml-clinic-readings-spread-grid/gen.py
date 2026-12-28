import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, d, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    full = kind in ("full", "far")
    a = n if full else rng.randint(1, n)
    b = d if full else rng.randint(1, d)
    base = [rng.randint(-900000, 990000) if kind in ("shift", "far") else rng.randint(-50, 100) for _ in range(b)]
    size = [rng.choice([0.5, 3, 20]) for _ in range(b)]
    if kind == "flat":
        size = [s if rng.random() < 0.5 else 0 for s in size]
    pull = [rng.uniform(-1, 1) for _ in range(b)]
    out.append("%d %d %d" % (a, b, rng.randint(0, 1)))
    for _ in range(a):
        g = rng.gauss(0, 1)
        row = [base[j] + size[j] * max(-8, min(8, pull[j] * g + rng.gauss(0, 0.6))) for j in range(b)]
        out.append(" ".join("%.*f" % (1 if kind == "full" else 3, v) for v in row))
print("\n".join(out))
