import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    d = n if kind in ("full", "zigzag") else rng.randint(1, n)
    a, b = [], []
    for i in range(d):
        x = rng.randint(-1000000, 1000000) / 100 if kind in ("full", "mix") else rng.randint(-50, 50) / 10
        y = rng.randint(-1000000, 1000000) / 100 if kind in ("full", "mix") else rng.randint(-50, 50) / 10
        if kind == "left":
            x, y = max(x, y), min(x, y)
        if kind == "still" and rng.random() < 0.8:
            y = x
        if kind == "zigzag":
            x, y = (0.0, 10000.0) if i % 2 == 0 else (10000.0, 0.0)
        a.append(x)
        b.append(y)
    out += [str(d), " ".join("%.2f" % x for x in a), " ".join("%.2f" % x for x in b)]
print("\n".join(out))
