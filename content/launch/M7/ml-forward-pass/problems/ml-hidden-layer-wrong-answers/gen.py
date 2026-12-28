import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, top, kind = A[0], A[1], A[2], A[3]
out = [str(t)]


def table(rows, cols, size):
    for _ in range(rows):
        out.append(" ".join("%.4f" % rng.uniform(-size, size) for _ in range(cols)))


for _ in range(t):
    n, d, h, c = (rng.randint(1, top) for _ in range(4))
    if kind == "square":
        h = c = n
    elif kind == "hidden":
        h = n
    elif kind == "prizes":
        c = n
    elif kind == "one":
        n = 1
    elif kind == "full":
        n, d, h, c = 500, 60, 64, 40
    elif kind == "wide":
        n, d, h, c = 64, 50, 64, 64
    size = 10 if kind == "strong" else 1.5
    out.append("%d %d %d %d" % (n, d, h, c))
    table(n, d, size)
    table(d, h, size if kind not in ("full", "wide") else 0.3)
    table(1, h, 3)
    table(h, c, size if kind not in ("full", "wide") else 0.3)
    table(1, c, 2)
print("\n".join(out))
