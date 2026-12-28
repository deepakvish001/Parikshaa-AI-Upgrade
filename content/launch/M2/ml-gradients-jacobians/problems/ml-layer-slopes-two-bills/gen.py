import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, layers, size, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    L = layers if kind in ("narrow", "wide", "deep") else rng.randint(1, layers)
    dims = [rng.randint(1, size) for _ in range(L + 1)]
    if kind == "square":
        dims = [rng.randint(2, size)] * (L + 1)
    if kind in ("narrow", "wide", "deep"):
        dims = [size] * (L + 1)
        dims[-1 if kind == "narrow" else 0] = 1 if kind != "deep" else size // 2
    out.append(str(L))
    for i in range(L):
        rows, cols = dims[i + 1], dims[i]
        top = min(3.0, 3.0 / cols ** 0.5)
        out.append("%d %d" % (rows, cols))
        out.append(" ".join("%g" % (0 if kind == "zeros" and rng.random() < 0.3 else round(rng.uniform(-1.5, 1.5), 4)) for _ in range(rows)))
        for _ in range(rows):
            out.append(" ".join("%g" % round(rng.uniform(-top, top), 4) for _ in range(cols)))
print("\n".join(out))
