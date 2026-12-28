import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, cases, T, d, K, kind = A[0], A[1], A[2], A[3], A[4], A[5]
out = [str(cases)]
for _ in range(cases):
    if kind in ("full", "late"):
        n, w, k = T, d, K
    else:
        n, w, k = rng.randint(1, T), rng.randint(1, d), rng.randint(1, K)
    lag = {"now": 0, "full": 3, "late": 40, "never": n + rng.randint(0, 3)}.get(kind, rng.randint(0, 4))
    alpha = rng.choice([0, 0.5, 1, 2, 5.5]) if kind not in ("full", "late") else 1.5
    ridge = rng.choice([0.1, 0.5, 1, 2, 10, 100]) if kind not in ("full", "late") else 0.5
    true = [[rng.uniform(-1, 1) for _ in range(w)] for _ in range(k)]
    out.append("%d %d %d %d %.2f %.2f" % (n, w, k, lag, alpha, ridge))
    same = [rng.randint(-3, 3) for _ in range(w)]
    for _ in range(n):
        if kind == "same":
            x = same
        elif kind == "unit":
            j = rng.randrange(w)
            x = [rng.choice([1, 2]) if i == j else 0 for i in range(w)]
        else:
            x = [1.0] + [round(rng.uniform(-1.5, 1.5), 3) for _ in range(w - 1)]
        r = [min(5.0, max(0.0, 2.5 + sum(p * q for p, q in zip(x, th)) + rng.gauss(0, 0.4))) for th in true]
        if kind == "unit":
            r = [rng.choice([1, 4]) for _ in range(k)]
        out.append(" ".join("%.3f" % v for v in x) + " " + " ".join("%.1f" % v for v in r))
print("\n".join(out))
