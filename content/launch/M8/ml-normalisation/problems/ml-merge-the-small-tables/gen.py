import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, k, d, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    K = k if kind == "full" else rng.randint(1, k)
    D = d if kind == "full" else rng.randint(1, d)
    centre = [rng.uniform(-9e5, 9e5) if kind == "far" else rng.uniform(-5, 5) for _ in range(D)]
    apart = {"same": 0.0, "far": 1.0, "full": 3.0}.get(kind, rng.choice([0.5, 3, 20]))
    counts, means, variances = [], [], []
    for i in range(K):
        if kind == "ones":
            n = 1
        elif kind == "holes":
            n = rng.choice([0, 0, 1, 2, 5])
        elif kind == "full":
            n = rng.randint(0, 1000)
        else:
            n = rng.randint(1, 8)
        if i == K - 1 and sum(counts) == 0 and n == 0:
            n = 3
        counts.append(n)
        means.append([c + rng.gauss(0, 1) * apart if n else 0.0 for c in centre])
        variances.append([rng.random() * 4 if n > 1 else 0.0 for _ in range(D)])
    out += ["%d %d" % (K, D), " ".join(map(str, counts))]
    out += [" ".join("%.4f" % x for x in row) for row in means + variances]
print("\n".join(out))
