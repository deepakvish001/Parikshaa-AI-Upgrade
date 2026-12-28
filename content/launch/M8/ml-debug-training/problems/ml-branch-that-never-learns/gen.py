import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
f = lambda lo, hi, m: ["%.2f" % rng.uniform(lo, hi) for _ in range(m)]
out = [str(t)]
for _ in range(t):
    full = kind in ("full", "deep")
    d, k = (12, 12) if full else (rng.randint(1, 3), rng.randint(1, 3))
    m = n if full else rng.randint(1, n)
    rounds = 1 if kind == "one" else 6 if kind == "deep" else rng.randint(1, 3)
    steps = 30 if full else rng.randint(1, 4)
    lr = 0.002 if full else rng.choice([0.01, 0.02, 0.05, 0.1])
    wide = 0.3 if full else 2 if kind == "steep" else 1
    out.append("%d %d %d %d %d %s" % (m, d, k, rounds, steps, lr))
    out += [" ".join(f(-1, 1, d) + f(-4, 4, 1)) for _ in range(m)]
    out += [" ".join(f(-wide, wide, k)) for _ in range(d)]
    b = 0 if kind == "zero" else wide / 2
    out += [" ".join(f(-b, b, k)) for _ in range(k)]
    out.append(" ".join(f(-1, 1, k)))
print("\n".join(out))
