import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, steps, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for case in range(t):
    full = kind == "full"
    m = n if full else rng.randint(1, n)
    d = 9 if full else rng.randint(1, 9)
    s = steps if full else rng.randint(1, steps)
    lo, hi = {"bright": (128, 255), "dark": (0, 127), "ends": (0, 255)}.get(kind, (0, 255))
    true = [rng.uniform(-8, 8) for _ in range(d)]
    base = rng.uniform(-10, 10)
    share = rng.uniform(0.02, 0.2) if kind == "slow" else rng.uniform(0.2, 1)
    lr = max(0.0001, int(share / (d + 1) * 10000) / 10000)
    beta = 0.0 if case % 4 == 3 else round(rng.uniform(0, 0.9), 2)
    out.append("%d %d %d %.4f %.2f %.2f" % (m, d, s, lr, beta, rng.uniform(-5, 5)))
    far = 20 if kind == "far" else 3
    out.append(" ".join(str(rng.randint(-far, far)) for _ in range(d)))
    for _ in range(m):
        g = [rng.choice([0, 127, 128, 255]) if kind == "ends" else rng.randint(lo, hi) for _ in range(d)]
        y = sum((v / 128 - 1) * c for v, c in zip(g, true)) + base + rng.gauss(0, 0.3)
        out.append(" ".join(map(str, g)) + " %.2f" % max(-100, min(100, y)))
print("\n".join(out))
