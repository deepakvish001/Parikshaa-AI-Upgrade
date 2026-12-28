import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, d, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    if kind == "full":
        p, blocks, k = 32, n // 32, d
    else:
        p = rng.choice([v for v in (1, 2, 4, 8, 16, 32) if v <= n])
        blocks = rng.randint(1, n // p)
        k = rng.randint(1, min(d, p))
    # signs whose columns are orthogonal: bit parity, stacked in blocks of different size
    pick = rng.sample(range(p), k)
    scale = [rng.randint(1, 1 if kind == "unit" else 5) for _ in range(k)]
    X = []
    for _ in range(blocks):
        s = rng.randint(1, 1 if kind == "unit" else 4)
        X += [[s * scale[j] * (-1 if bin(i & pick[j]).count("1") % 2 else 1) for j in range(k)] for i in range(p)]
    X += [[0] * k for _ in range(rng.randint(0, n - len(X)) if len(X) < n else 0)]
    rng.shuffle(X)
    y = []
    true = [rng.choice([0, 0, rng.uniform(-4, 4)]) for _ in range(k)]
    for row in X:
        v = sum(a * b for a, b in zip(row, true)) + rng.gauss(0, 3)
        y.append(int(max(-100, min(100, round(v)))))
    if kind == "flat":
        y = [rng.randint(-3, 3)] * len(X)
    r = [abs(sum(row[j] * v for row, v in zip(X, y))) for j in range(k)]
    if kind == "edge":
        lam = float(rng.choice(r))
    elif kind == "free":
        lam = 0.0
    elif kind == "heavy":
        lam = max(r) + rng.choice([-0.1, 0.0, 0.1, 5])
    else:
        lam = rng.choice([0.5, 0.1, 0.3]) * max(r)
    lam = max(0.0, min(1000000.0, round(lam, 1)))
    out.append("%d %d %.1f" % (len(X), k, lam))
    out += [" ".join(map(str, row)) for row in X] + [" ".join(map(str, y))]
print("\n".join(out))
