import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, top, moves, longest, kind = A[0], A[1], A[2], A[3], A[4], A[5]


def row(n):
    k = min(n, rng.randint(1, 3))
    cut = sorted(rng.sample(range(1, 20), k - 1))
    parts = [(b - a) * 5 for a, b in zip([0] + cut, cut + [20])]
    out = [0] * n
    for i, p in zip(rng.sample(range(n), k), parts):
        out[i] = p
    return out


full = kind in ("full", "chain")
out = [str(t)]
for _ in range(t):
    n = top if full else rng.randint(1, top)
    m = moves if full else rng.randint(1, moves)
    gamma = rng.choice([0.0, 0.5, 0.8, 0.9, 0.95]) if not full else rng.choice([0.95, 0.99])
    P = [[row(n) for _ in range(m)] for _ in range(n)]
    big = 2 if kind == "twins" else 100
    R = [[rng.randint(-big, big) for _ in range(m)] for _ in range(n)]
    V = [rng.randint(-big, big) * (3 if kind == "high" else 1) for _ in range(n)]
    if kind == "high":
        V = [abs(v) + 100 for v in V]
    if kind == "zero" or kind == "twins" and rng.random() < 0.5:
        V = [0] * n
    if kind == "twins":
        for s in range(n):
            for a in range(1, m):
                if rng.random() < 0.6:
                    P[s][a], R[s][a] = list(P[s][0]), R[s][0]
    if kind == "chain":
        for s in range(n):
            for a in range(m):
                to = min(n - 1, s + 1) if a == 0 else max(0, s - a)
                P[s][a] = [90 * (j == to) + 10 * (j == s) for j in range(n)]
                R[s][a] = 100 if s == n - 1 and a == 0 else -a
        V = [0] * n
    if kind == "full":
        plan = [("walk", 8), ("urgent", longest), ("hold", 900), ("urgent", longest)] if t == 1 else [(w, k) for w, k in [("hold", 30), ("walk", 3), ("urgent", longest)]]
    elif kind == "chain":
        plan = [("urgent", longest), ("walk", 2), ("hold", 20), ("urgent", 5)]
    else:
        plan = [(rng.choice(["hold", "walk", "urgent"]), rng.randint(1, longest)) for _ in range(rng.randint(1, 5))]
    out.append("%d %d %.2f %d" % (n, m, gamma, len(plan)))
    out += [" ".join(map(str, r)) for block in P for r in block]
    out += [" ".join(map(str, r)) for r in R]
    out.append(" ".join(map(str, V)))
    out += ["%s %d" % p for p in plan]
print("\n".join(out))
