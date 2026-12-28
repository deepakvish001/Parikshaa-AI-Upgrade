import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, m, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    S = n if kind == "full" else rng.randint(1, n)
    K = m if kind in ("full", "greedy") else rng.randint(1, m)
    g = rng.choice([0.5, 0.9, 0.99, round(rng.uniform(0, 0.99), 4)])
    if kind == "zero":
        g = 0.0
    if kind == "close":
        g = 0.99
    P, R = [], []
    for _ in range(S):
        moves = []
        for _ in range(K):
            w = [rng.randint(1, 9) if kind == "full" or rng.random() < 0.5 else 0 for _ in range(S)]
            w[rng.randrange(S)] += 1
            row = [x * 10000 // sum(w) for x in w]
            row[w.index(max(w))] += 10000 - sum(row)
            moves.append([x / 10000 for x in row])
        P.append(moves)
        R.append([rng.randint(-20, 20) if kind == "full" else rng.randint(-4, 5) for _ in range(K)])
    plan = [rng.randrange(K) for _ in range(S)]
    V = [0.0] * S
    for _ in range(12 if kind == "far" else 200):
        V = [R[s][plan[s]] + g * sum(p * v for p, v in zip(P[s][plan[s]], V)) for s in range(S)]
    noise = {"close": 0.004, "high": 2.0, "low": 2.0, "far": 0.0}.get(kind, rng.choice([0.0, 0.01, 1.0]))
    for s in range(S):
        if kind == "high":
            V[s] += rng.choice([0, 1]) * rng.uniform(0, noise)
        elif rng.random() < 0.5:
            V[s] += rng.uniform(-noise, noise)
    V = [round(v, 4) for v in V]
    worst = max(abs(R[s][plan[s]] + g * sum(p * v for p, v in zip(P[s][plan[s]], V)) - V[s]) for s in range(S))
    tol = rng.choice([x for x in ([0.02, 0.05] if kind == "close" else [0.001, 0.01, 0.05, 0.5, 2]) if abs(x - worst) > 0.0001])
    out.append("%d %d %.4f %.4f" % (S, K, g, tol))
    out.append(" ".join(map(str, plan)))
    out.append(" ".join("%.4f" % v for v in V))
    for moves in P:
        for row in moves:
            out.append(" ".join("%.4f" % x for x in row))
    for row in R:
        out.append(" ".join(map(str, row)))
print("\n".join(out))
