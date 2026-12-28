import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, k, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    m = n if kind in ("full", "steep") else rng.randint(1, n)
    c = m if kind == "all" else min(k, m) if kind in ("full", "steep") else rng.randint(1, min(m, k))
    lam = [rng.uniform(1, 200)]
    for i in range(1, m):
        r = rng.uniform(0.45, 0.6) if kind == "steep" else rng.uniform(0.7, 0.88)
        lam.append(lam[-1] * r if i <= c else rng.uniform(0, lam[c]))
    if kind == "minus":
        lam = [-v for v in lam]
    elif kind != "plus":
        lam = [v * rng.choice([-1, 1]) for v in lam]
    S = [[lam[i] if i == j else 0.0 for j in range(m)] for i in range(m)]
    for _ in range(3 if m > 1 else 0):
        u = [rng.gauss(0, 1) for _ in range(m)]
        s = sum(v * v for v in u)
        w = [sum(a * b for a, b in zip(r, u)) * 2 / s for r in S]
        h = sum(a * b for a, b in zip(u, w)) / s
        w = [a - h * b for a, b in zip(w, u)]
        S = [[v - a * y - b * x for v, x, y in zip(r, u, w)] for r, a, b in zip(S, u, w)]
    rows = [["%.6f" % S[max(i, j)][min(i, j)] for j in range(m)] for i in range(m)]
    out += ["%d %d" % (m, c)] + [" ".join(r) for r in rows]
print("\n".join(out))
