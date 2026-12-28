import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]


def rows(r, c, top):
    return [" ".join("%.2f" % rng.uniform(-top, top) for _ in range(c)) for _ in range(r)]


for _ in range(t):
    size = n if kind in ("full", "wide", "peak") else rng.randint(1, n)
    d, G = rng.randint(1, 6), rng.randint(1, 4)
    H, h = G * rng.randint(1, 4), rng.randint(1, 4)
    if kind == "single":
        G = 1
    if kind == "own":
        H = G
    if kind in ("full", "peak"):
        d, H, G, h = 4, 16, 4, 4
    if kind == "wide":
        d, H, G, h = 16, 32, 8, 2
    top = 40 if kind in ("huge", "peak") else 1
    out.append("%d %d %d %d %d" % (size, d, H, G, h))
    out += rows(d, H * h, top) + rows(d, G * h, top) + rows(d, G * h, 5) + rows(size, d, top)
print("\n".join(out))
