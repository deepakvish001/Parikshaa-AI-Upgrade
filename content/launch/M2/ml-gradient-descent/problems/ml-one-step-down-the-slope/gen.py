import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    m = n if kind == "full" else rng.randint(1, n)
    top = 1000 if kind in ("full", "big") else 5
    rate = rng.uniform(0.001, 10 if kind == "big" else 1)
    if kind == "still":
        rate = 0
    w = [rng.uniform(-top, top) for _ in range(m)]
    g = [rng.uniform(-top, top) for _ in range(m)]
    if kind == "zeros":
        g = [v if rng.random() < 0.4 else 0 for v in g]
    if kind == "whole":
        w, g = [round(v) for v in w], [round(v) for v in g]
    out.append("%d %.4f" % (m, rate))
    out += [" ".join("%.3f" % v for v in row) for row in (w, g)]
print("\n".join(out))
