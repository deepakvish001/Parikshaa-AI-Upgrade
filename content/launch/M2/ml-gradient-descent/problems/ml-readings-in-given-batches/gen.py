import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, d, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    a = n if kind in ("full", "wide") else rng.randint(1, n)
    k = d if kind in ("full", "wide") else rng.randint(1, d)
    E = 4 if kind == "full" else 2 if kind == "wide" else rng.randint(1, 5)
    if kind == "full":
        sizes = [1, 7, 32, a, a - 1]
    elif kind == "wide":
        sizes = [1, 300, a // 2 + 1]
    elif kind == "short":
        sizes = [max(1, a - 1), a // 2 + 1, a + rng.randint(1, 5)]
    elif kind == "ends":
        sizes = [1, a]
    else:
        sizes = [rng.randint(1, a + 2) for _ in range(rng.randint(1, 4))]
    top = 1 if kind in ("full", "wide") else rng.choice([1, 3, 10])
    X = [[round(rng.uniform(-top, top), 2) for _ in range(k)] for _ in range(a)]
    true = [rng.uniform(-2, 2) for _ in range(k)]
    base = rng.uniform(-20, 20)
    y = [round(sum(p * q for p, q in zip(row, true)) + base + rng.gauss(0, 1), 2) for row in X]
    y = [min(100, max(-100, v)) for v in y]
    big = max(1 + sum(v * v for v in row) for row in X)
    lr = max(0.00001, float("%.2g" % (rng.uniform(0.2, 1.2) / big)))
    out += ["%d %d %d %s %d" % (a, k, E, ("%.6f" % min(lr, 1)), len(sizes)), " ".join(map(str, sizes))]
    out += [" ".join("%g" % v for v in row + [z]) for row, z in zip(X, y)]
    for _ in range(E):
        order = list(range(a))
        rng.shuffle(order)
        out.append(" ".join(map(str, order)))
print("\n".join(out))
