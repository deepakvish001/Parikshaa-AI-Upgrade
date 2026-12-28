import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, m, top, kind = A[0], A[1], A[2], A[3], A[4], A[5]
out = [str(t)]
for _ in range(t):
    big = kind in ("full", "near")
    a = n if big else rng.randint(1, n)
    b = m if big else rng.randint(1, m)
    if kind in ("keep", "near"):
        v = [rng.randint(-top, top) or 1 for _ in range(a)]
        lam = rng.randint(-45, 45)
        T = []
        for r in range(a):
            row = [0] * a
            row[r] = lam
            if a > 1:
                i, j = rng.sample(range(a), 2)
                row[i] += v[j]
                row[j] -= v[i]
            T.append(row)
        V = []
        for _ in range(b):
            c = rng.choice([-2, -1, 1, 2])
            u = [c * x for x in v]
            if rng.random() < 0.4:
                u[rng.randrange(a)] += 1
            V.append(u)
    else:
        T = [[rng.randint(-top, top) for _ in range(a)] for _ in range(a)]
        if kind == "same":
            T = [[T[min(i, j)][max(i, j)] for j in range(a)] for i in range(a)]
        V = [[0] * a if kind == "zero" and rng.random() < 0.3 else [rng.randint(-top, top) for _ in range(a)] for _ in range(b)]
    out.append("%d %d" % (a, b))
    out += [" ".join(map(str, r)) for r in T + V]
print("\n".join(out))
