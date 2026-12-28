import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, k, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    m = n if kind == "full" else rng.randint(2, n)
    f = k if kind == "full" else rng.randint(2, min(k, m))
    if kind == "single":
        m = rng.randint(2, min(n, 50))
        f = m
    if kind == "rest":
        f = rng.randint(2, k)
        m = f * rng.randint(1, max(1, n // f - 1)) + f - 1
    if kind == "small":
        y = [rng.randint(0, 3) for _ in range(m)]
    elif kind == "rise":
        y = sorted(rng.randint(0, 1000000) / 100 for _ in range(m))
    else:
        y = [min(10000, max(0, rng.gauss(4000, 1500))) for _ in range(m)]
    out += ["%d %d" % (m, f), " ".join("%.2f" % x for x in y)]
print("\n".join(out))
