import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, q, far, kind = A[0], A[1], A[2], A[3], A[4], A[5]


def mul(P, Q):
    return [[sum(a * b for a, b in zip(r, c)) for c in zip(*Q)] for r in P]


out = [str(t)]
for _ in range(t):
    m = n if kind in ("full", "minus", "small") else rng.randint(1, n)
    if kind == "whole":
        # whole numbers: P has determinant 1, so its inverse is whole too
        P = [[int(i == j) for j in range(m)] for i in range(m)]
        Q = [r[:] for r in P]
        for _ in range(2 * m if m > 1 else 0):
            i, j = rng.sample(range(m), 2)
            f = rng.choice([-1, 1])
            P = [[v + (f * r[j] if c == i else 0) for c, v in enumerate(r)] for r in P]
            Q = [[v - f * w for v, w in zip(Q[j], Q[i])] if a == j else Q[a] for a in range(m)]
        big = rng.choice([-1, 1]) * rng.randint(m, m + 3)
        rest = rng.sample(range(1 - abs(big), abs(big)), m - 1)
        D = [big] + rest
        T = mul([[v * d for v, d in zip(r, D)] for r in P], Q)
        c = [rng.choice([-2, -1, 1, 2])] + [rng.randint(-3, 3) for _ in range(m - 1)]
        x = [sum(a * b for a, b in zip(r, c)) for r in P]
        rows, xs = [" ".join(map(str, r)) for r in T], " ".join(map(str, x))
    else:
        S = [[0] * m for _ in range(m)]
        for i in range(m):
            for j in range(i + 1):
                S[i][j] = S[j][i] = rng.uniform(0.1, 1) + (rng.uniform(0, m / 3) if i == j else 0)
        d = [rng.uniform(0.5, 2) for _ in range(m)]
        f = {"small": 0.02, "minus": -rng.uniform(0.05, 1)}.get(kind, rng.choice([0.05, 1, 8]))
        e = [rng.choice([-1, 1]) for _ in range(m)]
        rows = [" ".join("%.4f" % (f * d[i] * e[i] * e[j] * S[i][j]) for j in range(m)) for i in range(m)]
        xs = " ".join("%.2f" % (e[i] * rng.uniform(1, 99)) for i in range(m))
    low = 0 if kind in ("whole", "mix") else far // 2
    out += ["%d %d" % (m, q)] + rows + [xs, " ".join(str(rng.choice([rng.randint(0, 6), rng.randint(low, far)])) for _ in range(q))]
print("\n".join(out))
