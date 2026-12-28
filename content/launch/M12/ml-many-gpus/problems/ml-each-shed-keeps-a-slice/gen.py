import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, K, P, N, kind = A[0], A[1], A[2], A[3], A[4], A[5]
out = [str(t)]
for _ in range(t):
    full = kind in ("full", "spike")
    k = K if full else rng.randint(1, K)
    p = P if full else rng.randint(1, P)
    n = N if full else rng.randint(1, N)
    if kind == "thin":
        n = rng.randint(1, max(1, p - 1))
    out.append("%d %d %d" % (k, p, n))
    lr = rng.choice([0.01, 0.05, 0.1, 0.5])
    b1, b2 = rng.choice([0, 0.5, 0.8, 0.9]), rng.choice([0.5, 0.9, 0.99, 0.999])
    eps = rng.choice(["0.00000001", "0.001", "0.1"])
    clip = 1000000 if kind == "never" else rng.choice([0.5, 1, 2, 5])
    out.append("%s %s %s %s %s" % (lr, b1, b2, eps, clip))
    out.append(" ".join("%.2f" % rng.uniform(-3, 3) for _ in range(n)))
    for _ in range(k):
        loud = rng.choice([0.2, 1, 6, 40]) if kind != "never" else 2
        if kind == "spike" and rng.random() < 0.8:
            loud = 0.02
        for _ in range(p):
            tilt = [rng.gauss(0, 1) for _ in range(3)]
            row = [loud * (rng.gauss(0, 1) + tilt[i % 3]) for i in range(n)]
            if kind == "zeros" and rng.random() < 0.6:
                row = [0.0] * n
            out.append(" ".join("%.3f" % max(-900, min(900, x)) for x in row))
print("\n".join(out))
