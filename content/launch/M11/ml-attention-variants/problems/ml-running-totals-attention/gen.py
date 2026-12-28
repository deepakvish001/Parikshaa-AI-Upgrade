import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    N = n if kind in ("full", "tinyfull") else rng.randint(1, n)
    d, m = rng.randint(1, 4), rng.randint(1, 3)
    if kind in ("full", "tinyfull"):
        d, m = 2, 1
    lo, hi = (-20, -15) if kind in ("tiny", "tinyfull") else (-20, 20) if kind == "wide" else (-3, 3)
    share = 0.3 if kind == "padding" else 0.8
    digits = 1 if n > 100 else 3
    out.append("%d %d %d" % (N, d, m))
    for cols, a, b in ((d, lo, hi), (d, lo, hi), (m, -100, 100)):
        for _ in range(N):
            out.append(" ".join("%g" % round(rng.uniform(a, b), digits) for _ in range(cols)))
    out.append(" ".join("1" if rng.random() < share else "0" for _ in range(N)))
print("\n".join(out))
