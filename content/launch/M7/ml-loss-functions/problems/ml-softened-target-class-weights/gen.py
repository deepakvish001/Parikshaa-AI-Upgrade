import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, k, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    full = kind == "full"
    m = n if full else rng.randint(1, n)
    c = k if full else rng.randint(2, k)
    soft = 0.0 if kind == "hard" else rng.choice([0.05, 0.1, 0.2, 0.35, 0.9])
    weight = [1.0] * c if kind == "even" else [round(rng.uniform(0.1, 20), 2) for _ in range(c)]
    size = 1000 if kind == "far" else rng.choice([1, 3, 10])
    out.append("%d %d %.2f" % (m, c, soft))
    out.append(" ".join("%.2f" % w for w in weight))
    out.append(" ".join(str(rng.randrange(c)) for _ in range(m)))
    for _ in range(m):
        out.append(" ".join("%.2f" % rng.uniform(-size, size) for _ in range(c)))
print("\n".join(out))
