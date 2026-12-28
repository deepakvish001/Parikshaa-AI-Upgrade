import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, c, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    a, b = (n, c) if kind == "full" else (rng.randint(1, n), rng.randint(1, c))
    out.append("%d %d" % (a, b))
    for _ in range(a):
        if kind == "tie":
            row = [rng.randint(-1, 1) for _ in range(b)]
        elif kind in ("far", "full"):
            mid = rng.randint(-9990, 9990)
            row = [mid + rng.uniform(-4, 4) for _ in range(b)]
        elif kind == "wide":
            row = [rng.choice([-10000, -800, 0, 5, 800, 9999, 10000]) for _ in range(b)]
        else:
            row = [rng.uniform(-4, 4) for _ in range(b)]
        out.append(" ".join("%.4f" % v for v in row))
print("\n".join(out))
