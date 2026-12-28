import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    m = n if kind in ("full", "far") else rng.randint(1, n)
    row = []
    for _ in range(m):
        if kind == "near":
            v = rng.uniform(-6, 6)
        elif kind == "whole":
            v = float(rng.randint(-3, 3))
        elif kind == "middle":
            v = rng.choice([-1, 1]) * rng.uniform(30, 60)
        elif kind == "edge":
            v = rng.choice([-1, 1]) * rng.uniform(700, 760)
        elif kind == "far":
            v = rng.choice([-1, 1]) * 10 ** rng.uniform(2.5, 6)
        else:
            v = rng.choice([-1, 1]) * 10 ** rng.uniform(-2, 6)
        row.append("%.3f" % (round(v, 3) + 0.0))
    out += [str(m), " ".join(row)]
print("\n".join(out))
