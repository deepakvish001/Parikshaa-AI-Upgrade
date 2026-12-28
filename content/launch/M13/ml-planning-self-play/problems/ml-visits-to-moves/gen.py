import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, B, W, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    full = kind == "full"
    b, a = (B, W) if full else (rng.randint(1, B), rng.randint(1, W))
    eps = rng.choice([0, 0.25, 0.25, 0.1, 0.5, 1])
    tau = []
    for _ in range(b):
        if kind == "cold":
            tau.append(rng.choice(["0", "0.0001", "0.001", "0.01", "0.05"]))
        else:
            tau.append(rng.choice(["0", "1", "0.5", "2", "0.25", "5", "0.1"]))
    prior, noise, legal, visits = [], [], [], []
    for _ in range(b):
        ok = [1 if rng.random() < (0.9 if full else 0.7) else 0 for _ in range(a)]
        if not any(ok):
            ok[rng.randrange(a)] = 1
        cut = rng.random() < 0.2
        p = [rng.random() ** 3 for _ in range(a)]
        s = sum(p)
        p = [0 if cut and ok[i] else round(p[i] / s, 4) for i in range(a)]
        d = [rng.random() ** 6 for _ in range(a)]
        s = sum(d)
        d = [round(x / s, 4) for x in d]
        if kind == "tie":
            v = [rng.choice([0, 7, 7]) for _ in range(a)]
        elif kind == "cold":
            top = rng.randint(1000, 1000000)
            v = [max(0, top - rng.choice([0, 0, 1, 2, 5, 100, top])) for _ in range(a)]
        elif kind == "idle":
            v = [rng.choice([0, 0, 0, 3]) if rng.random() < 0.3 else 0 for _ in range(a)]
        else:
            v = [int(800 * rng.random() ** 4) for _ in range(a)]
        prior.append(" ".join("%g" % x for x in p))
        noise.append(" ".join("%g" % x for x in d))
        legal.append(" ".join(map(str, ok)))
        visits.append(" ".join(str(x * y) for x, y in zip(v, ok)))
    out += ["%d %d %s" % (b, a, eps), " ".join(tau)] + prior + noise + legal + visits
print("\n".join(out))
