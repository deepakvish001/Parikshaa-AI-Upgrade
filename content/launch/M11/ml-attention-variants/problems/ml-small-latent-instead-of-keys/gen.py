import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    N = n if kind == "full" else rng.randint(1, n)
    r, H, d, e, m = rng.randint(1, 3), rng.randint(1, 3), rng.randint(1, 4), rng.randint(1, 3), rng.randint(1, 4)
    if kind == "full":
        r, H, d, e, m = 4, 16, 64, 4, 10
    if kind == "long":
        r, H, d, e, m = 2, 5, 8, 3, 10
    top = 10 if kind in ("huge", "full", "long") else 1.5
    digits = 0 if kind == "whole" else 1 if n > 100 else 2
    out.append("%d %d %d %d %d %d" % (N, r, H, d, e, m))
    for rows, cols, size in ((N, r, top), (r, H * d, top if kind != "full" else 1), (r, H * e, 10), (m, H * d, top if kind != "full" else 1)):
        for _ in range(rows):
            out.append(" ".join("%g" % round(rng.uniform(-size, size), digits) for _ in range(cols)))
    out.append(" ".join(str(rng.randint(1, N) if rng.random() < 0.8 else N) for _ in range(m)))
print("\n".join(out))
