import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, T, d, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    n = T if kind == "full" else rng.randint(2, T)
    m = d if kind == "full" else rng.randint(1, d)
    lr = rng.choice([0.01, 0.1, 0.5])
    keep = rng.choice([0.3, 0.5, 0.7, 0.8]) if n < 60 else rng.choice([0.8, 0.9, 0.95])
    eps = rng.choice([0.0001, 0.01, 0.3])
    calm = rng.randint(1, max(1, n // 3))
    share = rng.choice([0.3, 0.5, 0.7, 0.9])
    size = [rng.choice([0.5, 1, 3]) for _ in range(m)]
    jumps = []
    for i in range(m):
        k = 0 if kind == "calm" else 1 if kind == "one" else 2 if kind == "two" else rng.randint(0, 3)
        steps = set()
        for _ in range(k):
            a = rng.randint(calm + 1, n)
            steps.update(range(a, a + rng.randint(1, 2)))
        if kind == "late":
            steps.add(n)
        jumps.append(steps)
    out.append("%d %d %g %g %g %d %g" % (n, m, lr, keep, eps, calm, share))
    out.append(" ".join("%.3f" % rng.uniform(-100, 100) for _ in range(m)))
    for step in range(1, n + 1):
        row = []
        for i in range(m):
            g = size[i] * rng.uniform(0.6, 1.4) * (rng.uniform(8, 20) if step in jumps[i] else 1)
            row.append("%.3f" % (g if rng.random() < 0.7 else -g))
        out.append(" ".join(row))
print("\n".join(out))
