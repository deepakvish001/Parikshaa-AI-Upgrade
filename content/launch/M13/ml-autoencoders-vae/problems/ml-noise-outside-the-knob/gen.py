import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, S, n, k, d, kind = A[0], A[1], A[2], A[3], A[4], A[5], A[6]
out = [str(t)]


def rows(r, c, f):
    return [" ".join("%.3f" % f() for _ in range(c)) for _ in range(r)]


def noise():
    return max(-5.0, min(5.0, rng.gauss(0, 1)))


for _ in range(t):
    s, a, b, c = S, n, k, d
    if kind != "full":
        s, a, b, c = rng.randint(1, S), rng.randint(1, n), rng.randint(1, k), rng.randint(1, d)
    if kind == "one":
        s = 1
    if kind == "square":
        s = a = b = c
    lo, hi = {"wide": (1, 4), "thin": (-40, -5)}.get(kind, (-3, 1.5))
    out.append("%d %d %d %d" % (s, a, b, c))
    out += rows(a, b, lambda: rng.uniform(-2, 2))
    out += rows(a, b, lambda: rng.uniform(lo, hi))
    out += rows(s * a, b, noise)
    out += rows(b, c, lambda: rng.uniform(-1.5, 1.5))
    out += rows(a, c, lambda: rng.uniform(-3, 3))
print("\n".join(out))
