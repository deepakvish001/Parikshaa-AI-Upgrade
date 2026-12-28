import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, d, m, k, kind = A[0], A[1], A[2], A[3], A[4], A[5], A[6]
out = [str(t)]


def table(rows, cols, top):
    for _ in range(rows):
        out.append(" ".join("%g" % round(rng.uniform(-top, top), 3) for _ in range(cols)))


for _ in range(t):
    if kind == "full":
        a, b, c, e = n, d, m, k
    else:
        a, b, c, e = rng.randint(1, n), rng.randint(1, d), rng.randint(1, m), rng.randint(1, k)
    p = 1 if kind == "shared" or rng.random() < 0.4 else c
    q = 1 if kind == "shared" or rng.random() < 0.4 else e
    out.append("%d %d %d %d %d %d" % (a, b, c, e, p, q))
    table(a, b, 1.5)
    for _ in range(a):
        out.append(" ".join(str(rng.randint(0, 1)) for _ in range(e)))
    table(b, c, 1 / b ** 0.5)
    table(1, p, 1)
    top = 300 if kind == "huge" else 2
    table(c, e, top)
    table(1, q, top)
print("\n".join(out))
