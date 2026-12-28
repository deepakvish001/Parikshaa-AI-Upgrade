import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    m = n if kind == "full" else rng.randint(1, n)
    w = rng.randint(1, m + 3)
    alpha = rng.randint(1, 1000) / 1000
    if kind == "slow":
        alpha = rng.choice([0.001, 0.01, 0.05])
        w = m + rng.randint(0, 5)
    if kind == "fast":
        alpha = rng.choice([1.0, 0.999, 0.9])
        w = rng.randint(1, 2)
    if kind == "jump":
        cut = rng.randint(0, m)
        c = [rng.randint(0, 9) if i < cut else rng.randint(90000, 100000) for i in range(m)]
    elif kind == "equal":
        c = [rng.randint(0, 500)] * m
    else:
        c = [rng.randint(0, 100000 if kind == "full" else 400) for i in range(m)]
    out += ["%d %d %.3f" % (m, min(30000, w), alpha), " ".join(map(str, c))]
print("\n".join(out))
