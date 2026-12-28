import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, m, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    k = m if kind == "full" else rng.randint(1, m)
    n = 9 if kind in ("full", "long") else 1 if kind == "flat" and rng.random() < 0.5 else rng.randint(1, 5)
    if kind == "whole":
        coef = [rng.randint(-3, 3) for _ in range(n)]
        xs = [rng.randint(-3, 3) for _ in range(k)]
    else:
        coef = [rng.randint(-1000, 1000) / 100 for _ in range(n)]
        xs = [rng.randint(-300, 300) / 100 for _ in range(k)]
    if kind == "gaps":
        coef = [v if rng.random() < 0.4 else 0 for v in coef]
    if kind == "zero":
        xs = [0 if rng.random() < 0.5 else v for v in xs]
    out += ["%d %d" % (n, k), " ".join("%.2f" % v for v in coef), " ".join("%.2f" % v for v in xs)]
print("\n".join(out))
