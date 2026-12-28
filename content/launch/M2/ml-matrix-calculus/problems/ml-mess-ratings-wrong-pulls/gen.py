import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, m, k, kind = A[0], A[1], A[2], A[3], A[4], A[5]
out = [str(t)]
for _ in range(t):
    N, D, K = (n, m, k) if kind == "full" else (rng.randint(1, n), rng.randint(1, m), rng.randint(1, k))
    part = {"full": 0.3, "all": 1.0, "rare": 0.12}.get(kind, 0.6)
    lam = rng.choice(["0", "0.05", "0.5"])
    X, M = [], []
    for _ in range(N):
        mask = [1 if rng.random() < part else 0 for _ in range(D)]
        M.append(" ".join(map(str, mask)))
        X.append(" ".join("%.1f" % (rng.uniform(1, 5) if a else rng.choice([-1, 0, 99, 999])) for a in mask))
    out += ["%d %d %d %s" % (N, D, K, lam)] + X + M
    out += [" ".join("%.2f" % rng.uniform(-2, 2) for _ in range(K)) for _ in range(N + D)]
print("\n".join(out))
