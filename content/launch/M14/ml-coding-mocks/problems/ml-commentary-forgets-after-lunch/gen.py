import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, d, m, r, W, kind = A[0], A[1], A[2], A[3], A[4], A[5], A[6], A[7]
out = [str(t)]


def table(rows, cols, top):
    for _ in range(rows):
        out.append(" ".join("%g" % (rng.randint(-10 * top, 10 * top) / 10) for _ in range(cols)))


for _ in range(t):
    full = kind == "full"
    a, b, c, e, f = (n, d, m, r, W) if full else (rng.randint(1, n), rng.randint(1, d), rng.randint(1, m), rng.randint(1, r), rng.randint(1, W))
    if kind == "short":
        a = rng.randint(1, f)
    if kind == "laps":
        f = rng.randint(2, 4)
        a = n
    top = 10 if kind == "big" else 1
    out.append("%d %d %d %d %d" % (a, b, c, e, f))
    table(a, b, top)
    table(b, c, top)
    table(b, c, top)
    table(b, e, 3)
    if kind == "flat":
        out.append(" ".join(["0"] * f))
    elif kind == "slope":
        out.append(" ".join("%g" % (-0.5 * i) for i in range(f)))
    else:
        table(1, f, 2)
print("\n".join(out))
