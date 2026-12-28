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


def clear(P, R, gamma):
    """No lever's total lies between 0 and 0.01 under the best one."""
    go = [[[(j, c / 100) for j, c in enumerate(r) if c] for r in block] for block in P]
    V = [max(r) / (1 - gamma) for r in R]
    while True:
        gap = 0.0
        for s in range(len(R)):
            v = max(R[s][a] + gamma * sum(c * V[j] for j, c in go[s][a]) for a in range(len(R[s])))
            gap = max(gap, abs(v - V[s]))
            V[s] = v
        if gap <= 1e-6 * (1 - gamma):
            break
    for s in range(len(R)):
        q = [R[s][a] + gamma * sum(c * V[j] for j, c in go[s][a]) for a in range(len(R[s]))]
        if any(1e-5 < max(q) - x < 0.0101 for x in q):
            return False
    return True


out = [str(t)]
for _ in range(t):
    while True:
        n = top if kind in ("full", "lonely") else rng.randint(1, top)
        m = moves if kind in ("full", "lonely") else rng.randint(1, moves)
        gamma = rng.choice([0.0, 0.3, 0.5, 0.8, 0.9])
        if kind in ("full", "patient", "lonely"):
            gamma = 0.98 if kind == "full" else rng.choice([0.95, 0.97, 0.99])
        P = [[row(n) for _ in range(m)] for _ in range(n)]
        lo, hi = (-100, -1) if kind == "costs" else (-100, 100)
        R = [[rng.randint(lo, hi) for _ in range(m)] for _ in range(n)]
        if kind == "twins":
            for s in range(n):
                for a in range(1, m):
                    if rng.random() < 0.6:
                        P[s][a], R[s][a] = list(P[s][0]), R[s][0]
        if kind == "lonely":
            gamma = 0.99
            hot = rng.randrange(n)
            for s in range(n):
                for a in range(m):
                    to = hot if s == hot else rng.choice([j for j in range(n) if j != hot] or [s])
                    P[s][a] = [100 if j == to else 0 for j in range(n)]
                    R[s][a] = rng.choice([-1, 1]) * 40 + a if s == hot else 0
        if clear(P, R, gamma):
            break
    out.append("%d %d %.2f" % (n, m, gamma))
    out += [" ".join(map(str, r)) for block in P for r in block]
    out += [" ".join(map(str, r)) for r in R]
print("\n".join(out))
