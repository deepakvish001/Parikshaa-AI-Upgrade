import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, kind = A[0], A[1], A[2]
out = [str(t)]
for case in range(t):
    if kind == "wide":
        n, d, k, lam, tol, rounds = 11, 20000, 4, rng.choice([200, 1000]), "1e-8", 40
    elif kind == "tall":
        n, d, k, lam, tol, rounds = 600, 60, 8, 50, "1e-7", rng.randint(3, 9)
    elif kind == "many":
        n, d, k, lam, tol, rounds = rng.randint(2, 30), rng.randint(10, 100), rng.randint(2, 8), rng.choice([5, 20, 100]), rng.choice(["0.3", "0.05", "1e-3", "1e-8"]), rng.randint(3, 12)
    else:
        n, d, k = rng.randint(1, 5), rng.randint(1, 7), rng.randint(1, 4)
        lam = rng.choice(["0.5", "1", "4", "20"])
        tol = "1e-9" if kind == "exact" else rng.choice(["0.4", "0.15", "0.02"]) if kind == "loose" else rng.choice(["0.2", "1e-3", "1e-9"])
        rounds = rng.randint(1, 3) if kind == "short" else rng.randint(4, 12)
    top = 9 if kind in ("wide", "tall", "many") else rng.choice([1, 3, 5])
    out.append("%d %d %d %s %s %d" % (n, d, k, lam, tol, rounds))
    for _ in range(n):
        out.append(" ".join(str(rng.randint(-top, top)) for _ in range(d)))
    for j in range(k):
        size = rng.choice([1, 9, 99])
        if kind != "wide" and rng.random() < 0.15:
            size = 0
        out.append(" ".join(str(rng.randint(-size, size)) for _ in range(d)))
print("\n".join(out))
