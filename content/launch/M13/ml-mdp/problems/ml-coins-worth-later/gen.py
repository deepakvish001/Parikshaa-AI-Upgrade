import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    m = n if kind in ("full", "long") else rng.randint(1, n)
    g = rng.choice([0, 0.5, 0.9, 1, round(rng.random(), 4)])
    if kind == "full":
        g = rng.choice([0.99, 0.999])
    if kind == "long":
        g = rng.choice([0.5, 0.3, 0.9])
    if kind == "zero":
        g = 0
    if kind == "one":
        g = 1
    p = {"full": 0.001, "long": 0.0003, "open": 0.0, "each": 1.0}.get(kind, 0.3)
    r = [rng.randint(-100, 100) if kind in ("full", "long") else rng.randint(-5, 9) for _ in range(m)]
    e = [1 if rng.random() < p else 0 for _ in range(m)]
    out += ["%d %.4f" % (m, g), " ".join(map(str, r)), " ".join(map(str, e))]
print("\n".join(out))
