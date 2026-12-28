import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, d, h, kind = A
out = [str(t)]


def rows(count, size, top):
    return [" ".join("%.3f" % rng.uniform(-top, top) for _ in range(size)) for _ in range(count)]


for _ in range(t):
    if kind == "full":
        nn, dd, hh = n, d, h
    else:
        nn, dd, hh = rng.randint(1, n), rng.randint(1, d), rng.randint(1, h)
    top = 5 if kind == "wide" else 1.2
    rho = rng.choice([0.05, 0.1, 0.2, 0.5, 0.9])
    lam = rng.choice([0, 0.1, 1, 3]) if kind == "plain" else rng.choice([0.5, 1, 3])
    out.append("%d %d %d %.2f %.2f" % (nn, dd, hh, rho, lam))
    out += rows(nn, dd, top) + rows(dd, hh, top)
    if kind == "stuck":
        out.append(" ".join("%.3f" % (rng.choice([-1, 1]) * rng.uniform(15, 200)) for _ in range(hh)))
    else:
        out += rows(1, hh, 2)
    out += rows(hh, dd, 1) + rows(1, dd, 1)
print("\n".join(out))
