import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, top, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    m = n if kind == "full" else rng.randint(1, n)
    v = [rng.randint(-top, top) for _ in range(m)]
    if kind == "zero" and rng.random() < 0.3:
        v = [0] * m
    if kind == "gap" and m > 1:
        v[0] = 0
    lam = rng.choice([-3, -2, -1, 0, 1, 2, 3]) if top < 20 else rng.randint(-200, 200)
    T = []
    for r in range(m):
        row = [0] * m
        row[r] = lam
        if m > 1:
            for _ in range(1 if top > 20 else 3):
                i, j = rng.sample(range(m), 2)
                c = rng.choice([-1, 1])
                row[i] += c * v[j]
                row[j] -= c * v[i]
        T.append(row)
    if rng.random() < 0.45:
        T[rng.randrange(m)][rng.randrange(m)] += rng.choice([-1, 1])
    out.append(str(m))
    out += [" ".join(map(str, r)) for r in T]
    out.append(" ".join(map(str, v)))
print("\n".join(out))
