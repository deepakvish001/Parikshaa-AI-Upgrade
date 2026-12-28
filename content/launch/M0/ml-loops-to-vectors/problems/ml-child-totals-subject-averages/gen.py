import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, d, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    a, b = (n, d) if kind in ("full", "exact") else (rng.randint(1, n), rng.randint(1, d))
    if kind == "square":
        b = a
    out.append("%d %d" % (a, b))
    for _ in range(a):
        if kind == "half":
            row = [rng.randint(0, 200) / 2 for _ in range(b)]
        else:
            row = [rng.randint(0, 1000) / 10 for _ in range(b)]
        out.append(" ".join("%g" % v for v in row))
print("\n".join(out))
