import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, d, k, kind = A[0], A[1], A[2], A[3], A[4], A[5]
out = [str(t)]


def row(c, top):
    return " ".join("%.3f" % rng.uniform(-top, top) for _ in range(c))


for _ in range(t):
    a, b, c = (n, d, k) if kind == "full" else (rng.randint(1, n), rng.randint(1, d), rng.randint(1, k))
    part = {"rare": 0.08, "none": 0.0, "all": 1.0}.get(kind, rng.choice([0.2, 0.5, 0.8]))
    top = 0.5 if kind == "full" else 1.5
    fill = 0.0 if rng.random() < 0.5 else rng.uniform(-1, 1)
    w = rng.choice([0.0, 1.0]) if rng.random() < 0.1 else rng.uniform(0, 1)
    out.append("%d %d %d %.3f %.3f" % (a, b, c, fill, w))
    out += [row(b, top) for _ in range(a)]
    out += [" ".join("1" if rng.random() < part else "0" for _ in range(b)) for _ in range(a)]
    out += [row(c, top) for _ in range(b)]
    out.append(row(c, top))
    out += [row(b, top) for _ in range(c)]
    out.append(row(b, top))
print("\n".join(out))
