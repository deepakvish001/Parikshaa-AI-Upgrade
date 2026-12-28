import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, m, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]


def box():
    if kind == "small":
        x, y = sorted(rng.randint(0, 6) for _ in range(2)), sorted(rng.randint(0, 6) for _ in range(2))
    elif kind == "flat":
        x, y = sorted(rng.randint(0, 3) for _ in range(2)), sorted(rng.randint(0, 2) for _ in range(2))
    elif kind == "apart":
        s, r = rng.randint(0, 40) * 100, rng.randint(0, 40) * 100
        x, y = [s, s + rng.randint(1, 90)], [r, r + rng.randint(1, 90)]
    else:
        s, r = rng.uniform(0, 4000), rng.uniform(0, 4000)
        x, y = [s, s + rng.uniform(1, 1000)], [r, r + rng.uniform(1, 1000)]
    return "%.2f %.2f %.2f %.2f" % (x[0], y[0], x[1], y[1])


for _ in range(t):
    a, b = (n, m) if kind in ("full", "apart") else (rng.randint(1, n), rng.randint(1, m))
    out.append("%d %d" % (a, b))
    out += [box() for _ in range(a + b)]
print("\n".join(out))
