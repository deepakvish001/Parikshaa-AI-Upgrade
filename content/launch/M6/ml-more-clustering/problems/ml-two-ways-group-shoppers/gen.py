import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, k, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    m = n if kind in ("full", "names") else rng.randint(1, n)
    g, h = (k, k) if kind in ("full", "names") else (rng.randint(1, k), rng.randint(1, k))
    if kind == "single":
        g, h = rng.choice([(1, 1), (1, k), (k, 1)])
    top = 1000000 if kind in ("full", "names", "wide") else 9
    left = rng.sample(range(-top, top + 1), g)
    right = rng.sample(range(-top, top + 1), h)
    keep = rng.choice([0.0, 0.5, 0.8, 1.0])
    x = [rng.randrange(g) for _ in range(m)]
    y = [v % h if rng.random() < keep else rng.randrange(h) for v in x]
    out += [str(m), " ".join(str(left[v]) for v in x), " ".join(str(right[v]) for v in y)]
print("\n".join(out))
