import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    m = n if kind in ("full", "low") else rng.randint(1, n)
    f = []
    if kind == "power":
        while len(f) < 2 * m:
            a, b = rng.randint(0, 6), rng.randint(0, 3)
            x = 2 ** a * 5 ** b
            y = 5 ** a * 2 ** b
            if x <= 1000 and y <= 1000:
                f += [x / 10 ** rng.randint(0, 2), y / 10 ** rng.randint(0, 2)]
        rng.shuffle(f)
    else:
        for _ in range(m):
            if kind == "grow":
                v = rng.uniform(1, 1000)
            elif kind in ("shrink", "low"):
                v = rng.choice([rng.uniform(0.0001, 1), rng.uniform(0.0001, 0.01)])
            elif kind == "full":
                v = rng.uniform(0.5, 2.2)
            else:
                v = rng.choice([rng.uniform(0.01, 1), rng.uniform(1, 30), 1, 0.1, 10])
            f.append(max(0.0001, round(v, 4)))
        if kind == "zero" and rng.random() < 0.6:
            f[rng.randrange(len(f))] = 0
    out += [str(len(f)), " ".join("%.4f" % x for x in f)]
print("\n".join(out))
