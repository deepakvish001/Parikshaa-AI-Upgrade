import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, kind = A[0], A[1], A[2]


def quarter(hi):
    return "%g" % (rng.randint(-4 * hi, 4 * hi) / 4)


out = [str(t)]
for _ in range(t):
    b, n, d, k = rng.randint(1, 3), rng.randint(1, 5), rng.randint(1, 5), rng.randint(1, 4)
    if kind == "square":
        n = d = rng.randint(2, 4)
    if kind == "cube":
        b = n = d = k = rng.randint(2, 4)
    if kind == "alone":
        b = 1
    if kind == "full":
        b, n, d, k = 2, 2000, 20, 2000
    if kind == "oneclass":
        b, n, d, k = 1, 2000, 40, 2000
    if kind == "many":
        b, n, d, k = 100, 40, 20, 40
    if kind == "bigsquare":
        b, n, d, k = 8, 100, 100, 100
    out.append("%d %d %d %d" % (b, n, d, k))
    top = rng.choice([3, 100])
    out += [" ".join(str(rng.randint(0, top)) for _ in range(d)) for _ in range(b * n)]
    out += [" ".join(quarter(5) for _ in range(k)) for _ in range(b * d)]
    out += [" ".join(quarter(5) for _ in range(k)) for _ in range(b)]
print("\n".join(out))
