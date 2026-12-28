import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, T, d, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    n = T if kind == "full" else rng.randint(1, T)
    m = d if kind == "full" else rng.randint(1, d)
    if kind == "square":
        n = m
    lr = rng.choice([0.01, 0.1, 0.5, 1])
    eps = rng.choice([0.01, 0.1, 1]) if kind == "eps" else rng.choice([0.0001, 0.001, 0.1])
    size = [rng.choice([0.05, 1, 100]) for _ in range(m)]
    if kind == "quiet":
        size[rng.randrange(m)] = 0
    start = ["%.3f" % rng.uniform(-100, 100) for _ in range(m)]
    out += ["%d %d %g %g" % (n, m, lr, eps), " ".join(start)]
    for _ in range(n):
        out.append(" ".join("%.3f" % (0 if kind == "sparse" and rng.random() < 0.7 else rng.uniform(-z, z) + 0.0) for z in size))
print("\n".join(out))
