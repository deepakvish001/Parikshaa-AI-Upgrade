import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import math
seed, t, pairs, d, kind = A
out = [str(t)]
for _ in range(t):
    m = pairs if kind == "full" else rng.randint(1 if kind == "mix" else 2, pairs)
    n = 2 * m
    T = rng.choice([0.1, 0.2, 0.5, 1, 3])
    if kind == "cold":
        T = rng.choice([0.001, 0.002, 0.01])
    if kind == "full":
        T = rng.choice([0.05, 0.1])
    order = list(range(n))
    rng.shuffle(order)
    mate, x = [0] * n, [None] * n
    for i in range(m):
        a, b = order[2 * i], order[2 * i + 1]
        mate[a], mate[b] = b, a
        while True:
            base = [rng.gauss(0, 1) for _ in range(d)]
            both = []
            for _ in range(2):
                size = rng.choice([0.3, 1, 4]) if kind != "full" else rng.choice([0.05, 0.1])
                noise = 0 if kind == "same" and rng.random() < 0.5 else 0.6
                both.append([round((v + rng.gauss(0, noise)) * size, 3) for v in base])
            if all(math.sqrt(sum(v * v for v in r)) > 0.06 for r in both):
                break
        x[a], x[b] = both
    out += ["%d %d %g" % (n, d, T), " ".join(map(str, mate))]
    out += [" ".join("%g" % v for v in r) for r in x]
print("\n".join(out))
