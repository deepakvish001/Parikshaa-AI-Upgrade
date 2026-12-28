import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import math
seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    full = kind.startswith("full")
    m = n if full else rng.randint(1, n)
    rule = kind[5:] if full else kind
    if rule == "mix":
        rule = rng.choice(["rbf", "min", "minus", "tanh", "far", "any", "two"])
    tol = rng.choice([0.001, 0.01, 0.05, 0.2])
    x = [round(rng.uniform(0, 5), 1) for _ in range(m)]
    if rule == "minus":
        x = [v - 2.53 for v in x]
    a, b = rng.uniform(0.1, 1), rng.uniform(-1, 1)
    deep = -rng.uniform(1, 3)
    K = [[0.0] * m for _ in range(m)]
    for i in range(m):
        for j in range(i, m):
            if rule == "rbf":
                v = math.exp(-a * (x[i] - x[j]) ** 2)
            elif rule in ("min", "minus"):
                v = min(x[i], x[j])
            elif rule == "tanh":
                v = math.tanh(a * x[i] * x[j] / 5 + b)
            elif rule == "far":
                v = abs(x[i] - x[j])
            elif rule == "two":
                v = deep if i == j and i < 2 else (rng.uniform(1, 2) if i == j else 0.0)
            else:
                v = rng.uniform(-3, 3) + (3 * m ** 0.5 if i == j else 0)
            K[i][j] = K[j][i] = v
    if m > 1:
        way = rng.random()
        i, j = rng.sample(range(m), 2)
        if way < 0.2:
            K[i][j] += tol * rng.uniform(2, 9)
        elif way < 0.6:
            for i in range(m):
                for j in range(i):
                    K[i][j] += tol * rng.uniform(-0.6, 0.6)
    out.append("%d %.3f" % (m, tol))
    out += [" ".join("%.6f" % v for v in row) for row in K]
print("\n".join(out))
