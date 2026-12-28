import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, d, layers, kind = A[0], A[1], A[2], A[3], A[4], A[5]
out = [str(t)]
for _ in range(t):
    full = kind == "full"
    N = n if full else rng.randint(1, n)
    D = d if full else rng.randint(1, d)
    H = d if full else rng.randint(1, d + 1)
    L = layers if full or kind == "deep" else rng.randint(1, layers)
    big = {"tiny": 0.05, "loud": 5.0, "full": 0.15}.get(kind, rng.choice([0.2, 0.6, 1.0]))
    eps = rng.choice(["0.000001", "0.00001", "0.001", "0.01"])
    out.append("%d %d %d %d %s" % (N, D, H, L, eps))
    form = "%.2f" if full else "%.3f"
    for i in range(N):
        wide = rng.choice([0.3, 1, 30]) if kind != "full" else 1
        row = [rng.uniform(-1, 1) * wide for _ in range(D)]
        if all(abs(v) < 0.05 for v in row):
            row[0] = 0.7
        out.append(" ".join(form % v for v in row))
    for _ in range(L):
        for rows, cols in ((D, H), (H, D)):
            for _ in range(rows):
                out.append(" ".join(form % max(-10, min(10, rng.gauss(0, big))) for _ in range(cols)))
print("\n".join(out))
