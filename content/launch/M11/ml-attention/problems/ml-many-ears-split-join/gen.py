import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, big, kind = A[0], A[1], A[2], A[3]
out = [str(t)]


def rows(count, width, top):
    for _ in range(count):
        out.append(" ".join("%.4f" % rng.uniform(-top, top) for _ in range(width)))


for _ in range(t):
    full = kind == "full"
    b = 1 if full else rng.randint(1, 3)
    n = big if full else rng.randint(1, big)
    if full:
        d, heads = 24, rng.choice([4, 6, 8])
    else:
        heads = rng.randint(1, 4)
        d = heads * rng.randint(1, 3)
        if kind == "thin":
            d = heads = rng.randint(2, 6)
        if kind == "single":
            heads = 1
        if kind == "square":
            heads = rng.randint(2, 3)
            b = n = heads
            d = heads * heads
    out.append("%d %d %d %d" % (b, n, d, heads))
    rows(b * n, d, 1.0 if full else {"loud": 2.0}.get(kind, 1.3))
    for top in (1.0, 1.0, 4.0, 1.0):
        rows(d, d, top)
print("\n".join(out))
