import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, d, K, kind = A[0], A[1], A[2], A[3], A[4], A[5]
out = [str(t)]


def show(row):
    return " ".join("%g" % (round(z * 4) / 4) for z in row)


for _ in range(t):
    full = kind == "full"
    a, b, c = (n, d, K) if full else (rng.randint(1, n), rng.randint(1, d), rng.randint(1, K))
    X = [[rng.randint(-3, 3) for _ in range(b)] for _ in range(a)]
    if kind == "minus":
        X = [[-abs(z) for z in row] for row in X]
    true = [rng.choice([-2, 1, 1.5, 3]) if rng.random() < (0.05 if full else 0.5) else 0 for _ in range(b)]
    some = [j for j in range(b) if true[j]]
    y = [sum(row[j] * true[j] for j in some) for row in X]
    if kind not in ("exact", "minus"):
        y = [z + rng.randint(-6, 6) / 4 for z in y]
    y = [max(-1000, min(1000, z)) for z in y]
    if kind == "far":
        y = [rng.randint(-8, 8) / 4 for _ in y]
    big = max(abs(sum(X[i][j] * y[i] for i in range(a))) for j in range(b))
    lam = max(0.25, round(4 * big * rng.choice([0.02, 0.1, 0.3, 0.8, 1.5])) / 4)
    if kind == "exact":
        lam = rng.choice([0.25, 1, 5])
    out += ["%d %d %d %g" % (a, b, c, lam), show(y)] + [show(row) for row in X]
    for k in range(c):
        part = (k + 1) / c
        w = [z * part for z in true]
        for _ in range(rng.choice([0, 1, 2])):
            j = rng.randrange(b)
            w[j] += rng.choice([-1, -0.25, 0.25, 0.5])
        if kind == "far":
            w = [rng.randint(-12, 12) / 4 for _ in w]
        if kind == "exact" and rng.random() < 0.4:
            w = true
        out.append(show(w))
print("\n".join(out))
