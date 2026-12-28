import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, k, d, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    m, c = (k, d) if kind == "full" else (rng.randint(1, k), rng.randint(1, d))
    if kind == "three":
        c = 3
    out.append("%d %d" % (m, c))
    for _ in range(m):
        shape = rng.choice(["any", "up", "down", "thin up", "thin down"])
        S = [[0] * c for _ in range(c)]
        if shape == "any":
            for i in range(c):
                for j in range(i + 1):
                    S[i][j] = S[j][i] = rng.randint(-6, 6)
        else:
            # a sum of squares of whole rows: never below zero, and zero somewhere when there are too few rows
            for _ in range(rng.randint(0, c - 1) if shape[:4] == "thin" else c):
                row = [rng.randint(-1, 1) for _ in range(c)]
                for i in range(c):
                    for j in range(c):
                        S[i][j] += row[i] * row[j]
            if shape[:4] != "thin":
                for i in range(c):
                    S[i][i] += 1
            if shape[-4:] == "down":
                S = [[-v for v in row] for row in S]
        H = [[float(v) for v in row] for row in S]
        if kind != "even":
            for i in range(c):
                for j in range(i):
                    by = rng.randint(-8, 8) / 4
                    H[i][j] += by
                    H[j][i] -= by
        g = [0] * c
        if rng.random() < 0.15:
            g[rng.randrange(c)] = rng.choice([-0.5, 0.01, 2])
        out.append(" ".join("%g" % v for v in g))
        out += [" ".join("%g" % v for v in row) for row in H]
print("\n".join(out))
