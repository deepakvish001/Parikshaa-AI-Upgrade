import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, S, A, n, K, kind = A[0], A[1], A[2], A[3], A[4], A[5], A[6]
out = [str(t)]
full = kind in ("full", "long")
for _ in range(t):
    s_n = S if full else rng.randint(1, S)
    a_n = A if full else rng.randint(1, A)
    m = n if full else rng.randint(1, n)
    k = K if full else rng.randint(0 if kind == "mix" else 1, K)
    alpha = rng.choice([0.1, 0.25, 0.5, 0.8, 1])
    gamma = rng.choice([0, 0.5, 0.9, 0.95, 1]) if kind != "long" else 0.95
    kappa = rng.choice([0, 0.5, 2, 5]) if kind != "age" else rng.choice([1.5, 5])
    if full:
        alpha, kappa = 0.3, 0.01 if kind == "full" else 0.8
    out.append("%d %d %d %d %s %s %s" % (s_n, a_n, m, k, alpha, gamma, kappa))
    at = 0
    for _ in range(m):
        a = rng.randrange(a_n)
        end = rng.random() < (0.05 if full else 0.3)
        z = -1 if end else rng.randrange(s_n)
        if kind == "long" and not end:
            z = (at + rng.choice([1, 1, 1, 2])) % s_n
        r = rng.randint(20, 100) if end else rng.randint(-5, 5)
        if kind == "gate":
            r = rng.randint(-100, 100)
        out.append("%d %d %d %d" % (at, a, r, z))
        at = rng.randrange(s_n) if end else z
    if k:
        for _ in range(m):
            row = []
            for _ in range(k):
                row.append("%.4f" % rng.choice([0, 0.9999, rng.randrange(10000) / 10000]))
            out.append(" ".join(row))
print("\n".join(out))
