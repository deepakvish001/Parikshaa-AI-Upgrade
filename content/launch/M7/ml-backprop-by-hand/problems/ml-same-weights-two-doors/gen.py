import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, d, m, kind = A[0], A[1], A[2], A[3], A[4], A[5]
out = [str(t)]


def some(rows, cols, top, form="%.2f"):
    return [" ".join(form % rng.uniform(-top, top) for _ in range(cols)) for _ in range(rows)]


for _ in range(t):
    full = kind == "full"
    N = n if full else rng.randint(1, n)
    D = d if full else rng.randint(1, d)
    M = m if full else rng.randint(1, m)
    if kind == "square":
        M = D
    top = 20 if kind == "far" else 1.5
    a = some(N, D, top)
    b = some(N, D, top)
    if kind == "twins":
        b = [x if rng.random() < 0.5 else y for x, y in zip(a, b)]
    if kind == "zero":
        a = [" ".join(["0"] * D) for _ in range(N)]
    out.append("%d %d %d" % (N, D, M))
    out += a + b + some(D, M, 0.3 if full else 1.0) + some(1, M, 1.0)
    if kind == "apart":
        out.append(" ".join("%.2f" % rng.uniform(-5, -0.5) for _ in range(N)))
    else:
        out.append(" ".join("%.2f" % (rng.choice([-1, 1]) * rng.uniform(0.5, 5)) for _ in range(N)))
print("\n".join(out))
