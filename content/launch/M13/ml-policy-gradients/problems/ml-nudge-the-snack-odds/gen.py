import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, k, d, kind = A[0], A[1], A[2], A[3], A[4], A[5]
out = [str(t)]
for _ in range(t):
    full = kind == "full"
    m = n if full else rng.randint(1, n)
    kk = k if full or kind == "wide" else rng.randint(1, k)
    dd = d if full else rng.randint(1, d)
    top = {"mix": 1.5, "huge": 100, "full": 2, "wide": 1, "far": 30, "flat": 0}[kind]
    out.append("%d %d %d" % (m, kk, dd))
    for _ in range(kk):
        out.append(" ".join("%g" % round(rng.uniform(-top, top), 2) for _ in range(dd)))
    for _ in range(m):
        s = [round(rng.uniform(-3, 3), 1) if kind != "huge" else rng.choice([-10, 10, 9.5, 0.1]) for _ in range(dd)]
        g = round(rng.uniform(-20, 50), 1)
        out.append(" ".join("%g" % x for x in s) + " %d %g" % (rng.randrange(kk), g))
print("\n".join(out))
