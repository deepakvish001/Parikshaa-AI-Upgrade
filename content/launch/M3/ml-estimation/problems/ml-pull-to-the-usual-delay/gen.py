import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, g, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    full = kind in ("full", "few")
    m = n if full else rng.randint(0, n)
    k = g if full else rng.randint(1, g)
    usual = round(rng.uniform(-20, 60), 1)
    spread, noise = round(rng.uniform(0.5, 20), 1), round(rng.uniform(0.5, 20), 1)
    if kind == "wide":
        usual = round(rng.uniform(-10000, 10000), 1)
        spread, noise = rng.choice([(0.1, 1000), (1000, 0.1), (0.1, 0.1), (1000, 1000)])
    if kind == "same":
        noise = spread
    busy = rng.randint(1, k) if kind == "few" else k
    tr = [int(busy * rng.random() ** 2) if kind != "full" else rng.randrange(k) for _ in range(m)]
    lo, hi = (-10000, 10000) if kind == "wide" else (usual - 40, usual + 40)
    d = [round(rng.uniform(lo, hi), 1) for _ in range(m)]
    out += ["%d %d %.1f %.1f %.1f" % (m, k, usual, spread, noise), " ".join(map(str, tr)), " ".join("%.1f" % x for x in d)]
print("\n".join(out))
