import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, b, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    N = n if kind in ("full", "single") else rng.randint(1, n)
    B = min(N, b) if kind in ("full", "single") else rng.randint(1, min(N, b))
    d, m = rng.randint(1, 4), rng.randint(1, 3)
    if kind in ("full", "single"):
        d, m = 3, 2
    g = rng.randint(0, 3) if kind != "firsts" else rng.randint(2, 8)
    blocks = (N + B - 1) // B
    p = rng.randint(0, 6)
    if kind == "local":
        g, p = 0, 0
    if kind == "full":
        g, p = 3, 1000
    if kind == "single":
        g, p = 8, 1000
    pairs = [(rng.randrange(blocks), rng.randrange(blocks)) for _ in range(p)]
    if kind == "repeat" and pairs:
        pairs = [rng.choice(pairs[:2]) for _ in range(p)]
    size = 100 if kind in ("huge", "full", "single") else 2
    out.append("%d %d %d %d %d %d" % (N, d, m, B, g, p))
    for cols, top in ((d, size), (d, size), (m, 100)):
        for _ in range(N):
            out.append(" ".join("%g" % round(rng.uniform(-top, top), 1 if n > 100 else 3) for _ in range(cols)))
    out += ["%d %d" % x for x in pairs]
print("\n".join(out))
