import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, q, kind = A
out = [str(t)]
for _ in range(t):
    full = kind == "full"
    m = n if full else rng.randint(2, n)
    s = q if full else rng.randint(1, q)
    C = round(rng.choice([0.1, 0.5, 1, 2, 10]) if kind != "tight" else rng.uniform(0.1, 0.4), 2)
    y = [rng.choice([1, -1]) for _ in range(m)]
    if kind == "onelabel":
        y = [y[0]] * m
    if kind == "zero" or rng.random() < 0.3:
        a = [0] * m
    else:
        a = [rng.choice([0, C, round(rng.uniform(0, C), 2)]) for _ in range(m)]
    b = 0 if kind == "zero" else round(rng.uniform(-3, 3), 2)
    c = 12 if full else 3
    X = [[round(rng.uniform(-2, 2), 1) for _ in range(c)] for _ in range(m)]
    if kind in ("twins", "whole"):
        few = [[rng.randint(-2, 2) for _ in range(c)] for _ in range(max(1, m // 2))]
        X = [rng.choice(few) for _ in range(m)]
    K = [[0] * m for _ in range(m)]
    for i in range(m):
        for j in range(i + 1):
            v = sum(p * r for p, r in zip(X[i], X[j]))
            if kind == "typed":
                v = rng.uniform(-4, 4)
            if kind == "whole":
                v = rng.randint(-2, 2)
            if full:
                v = v / 3 + rng.uniform(-0.4, 0.4)
            K[i][j] = K[j][i] = round(v, 2)
    out += ["%d %d %s %s" % (m, s, C, b), " ".join(map(str, y)), " ".join(map(str, a))]
    out += [" ".join(map(str, r)) for r in K]
    for _ in range(s):
        i, j = rng.sample(range(m), 2)
        out.append("%d %d" % (i, j))
print("\n".join(out))
