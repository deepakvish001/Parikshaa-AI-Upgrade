import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, d, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    full = kind in ("full", "fulltie")
    r = n if full else rng.randint(1, n)
    c = d if full else rng.randint(1, d)
    tie = kind in ("tie", "fulltie")
    rate = rng.choice([0.0, 0.1, 0.2, 0.3, 0.5, 0.7, 0.9]) if tie else rng.randint(1, 95) / 100
    if kind == "zero":
        rate = 0.0
    if kind == "high":
        rate = rng.randint(85, 95) / 100
    out.append("%d %d %.2f" % (r, c, rate))
    for _ in range(r):
        out.append(" ".join("%.2f" % (rng.randint(-10000, 10000) / 100) for _ in range(c)))
    for _ in range(r):
        if tie or kind == "zero":
            out.append(" ".join("%.4f" % (rng.randint(0, 9) / 10) for _ in range(c)))
        else:
            out.append(" ".join("%.4f" % (rng.randint(0, 9999) / 10000) for _ in range(c)))
print("\n".join(out))
