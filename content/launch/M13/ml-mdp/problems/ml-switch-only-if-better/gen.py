import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, top, moves, kind = A[0], A[1], A[2], A[3], A[4]


def row(n):
    k = min(n, rng.randint(1, 3))
    cut = sorted(rng.sample(range(1, 20), k - 1))
    parts = [(b - a) * 5 for a, b in zip([0] + cut, cut + [20])]
    out = [0] * n
    for i, p in zip(rng.sample(range(n), k), parts):
        out[i] = p
    return out


out = [str(t)]
for _ in range(t):
    n = top if kind in ("full", "chain") else rng.randint(1, top)
    m = moves if kind in ("full", "chain") else rng.randint(1, moves)
    gamma = rng.choice([0.0, 0.3, 0.5, 0.75, 0.9, 0.95])
    if kind in ("full", "patient"):
        gamma = rng.choice([0.97, 0.99])
    P = [[row(n) for _ in range(m)] for _ in range(n)]
    big = 3 if kind == "twins" else 100
    R = [[rng.randint(-big, big) for _ in range(m)] for _ in range(n)]
    start = [rng.randrange(m) for _ in range(n)]
    if kind == "twins":
        for s in range(n):
            for a in range(1, m):
                if rng.random() < 0.6:
                    b = rng.randrange(a)
                    P[s][a], R[s][a] = list(P[s][b]), R[s][b]
    if kind == "chain":
        gamma = 0.95
        for s in range(n):
            for a in range(m):
                to = s if a == 0 else min(n - 1, s + 1) if a == m - 1 else max(0, s - a)
                P[s][a] = [100 if j == to else 0 for j in range(n)]
                R[s][a] = 0
            start[s] = 0
        R[n - 1][0] = 100
    out.append("%d %d %.2f" % (n, m, gamma))
    out += [" ".join(map(str, r)) for block in P for r in block]
    out += [" ".join(map(str, r)) for r in R]
    out.append(" ".join(map(str, start)))
print("\n".join(out))
