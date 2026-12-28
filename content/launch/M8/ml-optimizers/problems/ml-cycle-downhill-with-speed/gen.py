import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, d, steps, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    m = d if kind == "full" else rng.randint(1, d)
    s = steps if kind == "full" else rng.randint(0, steps)
    lr = rng.choice([0.01, 0.05, 0.1])
    keep = rng.choice([0.5, 0.8, 0.9, 0.95, 0.99])
    if kind == "plain":
        keep = 0
    if kind == "int" or (kind == "mix" and rng.random() < 0.3):
        start = [str(rng.randint(-100, 100)) for _ in range(m)]
    else:
        start = ["%.3f" % rng.uniform(-100, 100) for _ in range(m)]
    steep = ["%.2f" % rng.choice([rng.uniform(0, 10), rng.uniform(0, 1)]) for _ in range(m)]
    if kind == "mix" and rng.random() < 0.3:
        steep[rng.randrange(m)] = "0.00"
    out += ["%d %d %g %g" % (m, s, lr, keep), " ".join(start), " ".join(steep)]
print("\n".join(out))
