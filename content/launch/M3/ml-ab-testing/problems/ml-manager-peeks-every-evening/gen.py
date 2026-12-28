import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, r, d, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    n = r if kind == "full" else rng.randint(1, r)
    m = d if kind == "full" else rng.randint(1, d)
    if kind == "whole":
        var = [rng.choice([1, 4, 9]) for _ in range(m)]
    elif kind == "uneven":
        var = [round(rng.choice([0.5, 1, 60, 300]) * rng.uniform(0.5, 1.5), 2) for _ in range(m)]
    else:
        var = [round(rng.uniform(5, 60), 1) for _ in range(m)]
    cut = rng.choice([1.9599, 1.6449, 2.5758, 1.2816])
    pct = rng.choice([0, 1, 5, 7, 10, 20, 29, 50, 57, 100]) if kind != "full" else rng.choice([5, 7, 29])
    out += ["%d %d %g %d" % (n, m, cut, pct), " ".join("%g" % v for v in var)]
    for _ in range(n):
        row = [rng.gauss(0, v ** 0.5) for v in var]
        out.append(" ".join("%d" % round(x) if kind == "whole" else "%.2f" % x for x in row))
print("\n".join(out))
