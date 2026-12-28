import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    m = n if kind == "full" else rng.randint(1, n)
    if kind == "full":
        d, H, G, s = 5, 16, 4, 4
    else:
        d, s, G = rng.randint(1, 5), rng.randint(1, 4), rng.randint(1, 4)
        H = G * rng.randint(1, 4)
        if kind == "one":
            G = 1
        if kind == "own":
            G = H
        if kind == "share":
            G, H = rng.choice([(2, 4), (2, 6), (3, 6), (4, 8), (2, 8), (3, 9)])
    top = 20 if kind == "big" else 1.5
    out.append("%d %d %d %d %d" % (m, d, H, G, s))
    for rows, cols in ((m, d), (d, H * s), (d, G * s), (d, G * s)):
        for _ in range(rows):
            out.append(" ".join("%.2f" % rng.uniform(-top, top) for _ in range(cols)))
print("\n".join(out))
