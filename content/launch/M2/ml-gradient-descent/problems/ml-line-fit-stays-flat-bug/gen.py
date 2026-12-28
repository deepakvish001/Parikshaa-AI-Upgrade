import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, steps, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    m = n if kind == "full" else rng.randint(1, n)
    k = steps if kind == "full" else rng.randint(1, steps)
    if kind == "one":
        m = 1
    top = rng.choice([1, 3, 10])
    x = [rng.uniform(-top, top) for _ in range(m)]
    if kind == "shifted":
        x = [abs(v) for v in x]
    if kind == "same":
        x = [x[0]] * m
    if kind == "centred":
        half = x[: max(1, m // 2)]
        x = [round(v, 3) for v in half] + [-round(v, 3) for v in half]
        rng.shuffle(x)
        m = len(x)
    w, b = rng.uniform(-5, 5), rng.uniform(-20, 20)
    y = [w * v + b + rng.gauss(0, 1) for v in x]
    x = [round(v, 3) for v in x]
    rate = rng.uniform(0.2, 0.95) / (1 + sum(v * v for v in x) / m)
    out.append("%d %d %.6f" % (m, k, max(rate, 0.000001)))
    out += [" ".join("%.3f" % v for v in row) for row in (x, y)]
print("\n".join(out))
