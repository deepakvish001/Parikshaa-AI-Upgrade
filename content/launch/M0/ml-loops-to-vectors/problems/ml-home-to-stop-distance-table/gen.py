import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, m, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    a = n if kind in ("full", "square") else rng.randint(1, n)
    b = m if kind in ("full", "square") else rng.randint(1, m)
    if kind == "square":
        b = a
    out.append("%d %d" % (a, b))
    for _ in range(a + b):
        if kind == "tiny":
            p = (rng.randint(-2, 2), rng.randint(-2, 2))
        elif kind == "slant":
            v = rng.randint(-50, 50)
            p = (v, -v)
        else:
            p = (rng.randint(-10000, 10000) / 100, rng.randint(-10000, 10000) / 100)
        out.append("%g %g" % p)
print("\n".join(out))
