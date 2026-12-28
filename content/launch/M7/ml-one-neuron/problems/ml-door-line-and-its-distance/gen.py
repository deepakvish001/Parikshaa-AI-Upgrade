import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, d, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    full = kind in ("full", "tiny")
    m, k = (n, d) if full else (rng.randint(1, n), rng.randint(1, d))
    if kind == "plane":
        k = 2
    whole = kind in ("whole", "plane")
    top = 4 if whole else 100

    def value(size):
        return float(rng.randint(-size, size)) if whole else round(rng.uniform(-size, size), 3)

    w = [value(top) for _ in range(k)]
    if kind == "tiny":
        w = [rng.choice([-0.002, -0.001, 0.0, 0.001]) for _ in range(k)]
    if kind == "zero" and rng.random() < 0.5:
        w = [0.0] * k
    if kind == "onezero":
        w = [v if rng.random() < 0.5 else 0.0 for v in w]
    out += ["%d %d %.3f" % (m, k, value(top)), " ".join("%.3f" % v for v in w)]
    for _ in range(m):
        out.append(" ".join("%.3f" % value(top) for _ in range(k)))
print("\n".join(out))
