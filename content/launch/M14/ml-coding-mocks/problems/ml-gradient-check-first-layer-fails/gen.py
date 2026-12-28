import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, d, h, m, kind = A[0], A[1], A[2], A[3], A[4], A[5], A[6]
out = [str(t)]


def table(rows, cols, top, whole=False):
    for _ in range(rows):
        out.append(" ".join("%g" % (rng.randint(-top, top) if whole else rng.randint(-2 * top, 2 * top) / 2) for _ in range(cols)))


for _ in range(t):
    full = kind == "full"
    a, b, c, e = (n, d, h, m) if full else (rng.randint(1, n), rng.randint(1, d), rng.randint(1, h), rng.randint(1, m))
    if kind == "single":
        a = 1
    top = 10 if kind == "big" else 1 if kind in ("zero", "full") else 3
    out.append("%d %d %d %d" % (a, b, c, e))
    table(a, b, top, kind == "zero")
    table(a, e, top)
    table(b, c, top, kind == "zero")
    if kind == "dead":
        out.append(" ".join(["-10"] * c))
    elif kind == "bias":
        out.append(" ".join("%g" % rng.choice([-9, -5, 5, 9]) for _ in range(c)))
    else:
        table(1, c, top, kind == "zero")
    table(c, e, top)
    table(1, e, top)
print("\n".join(out))
