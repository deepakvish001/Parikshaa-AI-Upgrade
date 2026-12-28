import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    r = n if kind == "full" else rng.randint(1, n)
    d, m = (8, 8) if kind == "full" else (rng.randint(1, 5), rng.randint(1, 4))
    s, w = rng.randint(0, 3), rng.randint(1, 4)
    top = 2
    if kind == "full":
        s, w = A[4], A[5]
    if kind == "zero":
        s = 0
    if kind == "one":
        w = 1
    if kind == "edge":
        s = rng.randint(0, max(0, r - 2))
        w = max(1, r - s - rng.choice([0, 1, 1, 2]))
    if kind == "big":
        top = 100
    out.append("%d %d %d %d %d" % (r, d, m, s, w))
    for width, lim in ((d, top), (d, top), (m, 100)):
        for _ in range(r):
            out.append(" ".join("%.2f" % rng.uniform(-lim, lim) for _ in range(width)))
print("\n".join(out))
