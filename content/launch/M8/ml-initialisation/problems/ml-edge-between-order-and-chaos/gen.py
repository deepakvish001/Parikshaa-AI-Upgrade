import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, kind = A[0], A[1], A[2]
out = [str(t)]
for _ in range(t):
    if kind == "none":
        b = 0
    elif kind == "tiny":
        b = rng.randint(1, 60) / 1e6
    elif kind == "high":
        b = round(rng.uniform(2, 5), 3)
    else:
        b = round(5 * rng.random() ** 3, 6)
        if 0 < b < 1e-6:
            b = 0
    if kind == "tiny" or (kind == "none" and rng.random() < 0.5):
        w = round(rng.uniform(0.97, 1.05), 4)
    elif kind == "high":
        w = round(rng.uniform(4, 10), 2)
    else:
        w = round(rng.choice([rng.uniform(0.05, 1), rng.uniform(0.8, 3), rng.uniform(1, 10)]), 4)
    out.append("%.6f %.4f" % (b, w))
print("\n".join(out))
