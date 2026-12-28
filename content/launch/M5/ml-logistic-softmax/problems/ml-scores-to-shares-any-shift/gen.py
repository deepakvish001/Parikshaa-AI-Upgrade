import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, k, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    if kind == "full":
        a, b = n, k
    else:
        a, b = rng.randint(1, n), rng.randint(1, k)
        if a == b:
            b += 1
    out.append("%d %d" % (a, b))
    for _ in range(a):
        base = 0.0
        if kind in ("far", "full"):
            base = rng.choice([-1, 1]) * 10 ** rng.uniform(1, 5.9)
        if kind == "same":
            v = round(rng.uniform(-3, 3), 3)
            row = [v] * b
        elif kind == "whole":
            row = [float(rng.randint(-2, 2)) for _ in range(b)]
        elif kind == "wide":
            row = [rng.choice([-1, 1]) * 10 ** rng.uniform(0, 6) for _ in range(b)]
        else:
            row = [base + rng.uniform(-3, 3) for _ in range(b)]
        out.append(" ".join("%.3f" % (round(x, 3) + 0.0) for x in row))
print("\n".join(out))
