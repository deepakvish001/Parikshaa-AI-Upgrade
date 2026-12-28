import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, top, moves, turns, kind = A[0], A[1], A[2], A[3], A[4], A[5]


def row(n):
    k = min(n, rng.randint(1, 3))
    cut = sorted(rng.sample(range(1, 20), k - 1))
    parts = [(b - a) * 5 for a, b in zip([0] + cut, cut + [20])]
    out = [0] * n
    for i, p in zip(rng.sample(range(n), k), parts):
        out[i] = p
    return out


full = kind in ("full", "street", "rush")
out = [str(t)]
for _ in range(t):
    n = top if full else rng.randint(1, top)
    m = moves if full else rng.randint(1, moves)
    T = turns if full else rng.randint(1, turns)
    gamma = rng.choice([1.0, 1.0, 0.9, 0.5, 0.0]) if not full else rng.choice([1.0, 0.99])
    crowd = [rng.randint(0, 5) for _ in range(T)]
    P = [[row(n) for _ in range(m)] for _ in range(n)]
    lo, hi = (-20, 0) if kind == "loss" else (-20, 20)
    R = [[rng.randint(lo, hi) for _ in range(m)] for _ in range(n)]
    closing = [rng.randint(-60, 0 if kind == "loss" else 60) for _ in range(n)]
    if kind == "twins":
        for s in range(n):
            for a in range(1, m):
                if rng.random() < 0.6:
                    P[s][a], R[s][a] = list(P[s][0]), R[s][0]
    if kind in ("street", "home"):
        gamma = 1.0
        for s in range(n):
            for a in range(m):
                to = s if a == 0 else max(0, s - a) if a % 2 else min(n - 1, s + a // 2)
                P[s][a] = [100 if j == to else 0 for j in range(n)]
                R[s][a] = rng.randint(0, 5) + (s > n // 2) * 3 if a == 0 else 0
        closing = [0] + [-rng.randint(20, 1000) for _ in range(n - 1)]
    if kind == "rush":
        crowd = [5 if i >= T - T // 5 else i % 2 for i in range(T)]
    out.append("%d %d %d %.2f" % (n, m, T, gamma))
    out.append(" ".join(map(str, crowd)))
    out += [" ".join(map(str, r)) for block in P for r in block]
    out += [" ".join(map(str, r)) for r in R]
    out.append(" ".join(map(str, closing)))
print("\n".join(out))
