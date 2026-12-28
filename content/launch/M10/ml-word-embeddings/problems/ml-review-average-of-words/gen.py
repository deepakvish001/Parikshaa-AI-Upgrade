import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, V, d, n, L, kind = A[0], A[1], A[2], A[3], A[4], A[5], A[6]
out = [str(t)]
for _ in range(t):
    if kind == "full":
        v, k, m, l = V, d, n, L
    else:
        v, k, m, l = rng.randint(1, V), rng.randint(1, d), rng.randint(1, n), rng.randint(1, L)
    a = rng.choice([0.001, 0.01, 0.1, 0.5, 1])
    out.append("%d %d %d %d %s" % (v, k, m, l, a))
    whole = kind == "whole"
    for i in range(v):
        row = [rng.randint(-3, 3) if whole else round(rng.uniform(-9, 9), 2) for _ in range(k)]
        if kind == "zero" and rng.random() < 0.4:
            row = [0] * k
        out.append(" ".join(map(str, row)))
    out.append(" ".join(str(round(rng.random() ** 3, 4)) for _ in range(v)))
    q = [0 if kind == "zero" and rng.random() < 0.7 else rng.randint(-5, 5) for _ in range(k)]
    out.append(" ".join(map(str, q)))
    table, mask = [], []
    for i in range(m):
        real = rng.randint(0, l)
        lost = 0.6 if kind == "unknown" else 0.15
        table.append([(-1 if rng.random() < lost else rng.randint(0, v - 1)) for _ in range(real)] + [0] * (l - real))
        mask.append([1] * real + [0] * (l - real))
        if kind == "holes":
            for j in range(l):
                if rng.random() < 0.4:
                    table[-1][j] = mask[-1][j] = 0
    out += [" ".join(map(str, r)) for r in table + mask]
print("\n".join(out))
