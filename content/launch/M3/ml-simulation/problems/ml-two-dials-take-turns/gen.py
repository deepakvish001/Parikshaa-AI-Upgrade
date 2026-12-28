import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, d, c, T, kind = A[0], A[1], A[2], A[3], A[4], A[5]
out = [str(t)]
for _ in range(t):
    big = kind in ("full", "tight", "far")
    e, r, q = (d, c, T) if big else (rng.randint(1, d), rng.randint(1, c), rng.randint(1, T))
    if kind == "tight":
        # neighbours linked almost as strongly as a valid table allows
        own = [rng.choice([1, 2, 5]) for _ in range(e)]
        L = [[0.0] * e for _ in range(e)]
        for i in range(e):
            L[i][i] = float(own[i])
        for i in range(0, e - 1, 2):
            v = round(0.95 * (own[i] * own[i + 1]) ** 0.5 * rng.choice([-1, 1]), 3)
            L[i][i + 1] = L[i + 1][i] = v
    elif kind == "alone":
        L = [[0.0] * e for _ in range(e)]
        for i in range(e):
            L[i][i] = rng.choice([0.04, 0.25, 1, 9, 400])
    else:
        B = [[rng.randint(-2, 2) for _ in range(e)] for _ in range(e)]
        L = [[sum(B[i][k] * B[j][k] for k in range(e)) + (1 if i == j else 0) for j in range(e)] for i in range(e)]
    m = [round(rng.uniform(-20, 20), 1) for _ in range(e)]
    wide = 1000 if kind == "far" else 5
    x = [[max(-1000, min(1000, round(v + rng.uniform(-wide, wide), 1))) for v in m] for _ in range(r)]
    skip = rng.randint(0, q - 1) if kind != "far" else q // 2
    out.append("%d %d %d %d" % (e, r, q, skip))
    out.append(" ".join(map(str, m)))
    out += [" ".join("%g" % v for v in row) for row in L]
    out += [" ".join(map(str, row)) for row in x]
    out += [" ".join("%.3f" % max(-5, min(5, rng.gauss(0, 1))) for _ in range(e)) for _ in range(q * r)]
print("\n".join(out))
