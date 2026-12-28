import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    m = n if kind == "full" else rng.randint(1, n)
    whole = rng.random() < 0.5 if kind in ("mix", "wall", "full") else kind == "whole"
    row = []
    for _ in range(m):
        if kind == "wall":
            v = rng.choice([-1, 1]) * rng.uniform(690, 760)
        elif kind == "near":
            v = rng.uniform(-6, 6)
        elif rng.random() < 0.6:
            v = rng.uniform(-9, 9)
        else:
            v = rng.uniform(-10000, 10000)
        row.append("%d" % round(v) if whole else "%.3f" % v)
    out += ["%d %s" % (m, "int" if whole else "float"), " ".join(row)]
print("\n".join(out))
