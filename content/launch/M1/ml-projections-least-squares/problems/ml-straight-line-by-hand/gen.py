import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    m = n if kind in ("full", "far") else rng.randint(1, n)
    base = {"far": 999000, "close": rng.choice([-1, 1]) * rng.randint(100000, 900000)}.get(kind, 0)
    wide = {"far": 100, "close": 150, "full": 50000}.get(kind, rng.choice([30, 300, 3000]))
    same = kind == "same" or kind == "mix" and rng.random() < 0.15
    first = rng.randint(-wide, wide)
    slope, height = rng.uniform(-9, 9) * (0.002 if kind == "full" else 1), rng.uniform(-400, 400)
    xs, ys = [], []
    for _ in range(m):
        v = first if same else rng.randint(-wide, wide)
        xs.append("%.2f" % (base + v / 100))
        ys.append("%.2f" % (height + slope * v / 100 + rng.gauss(0, 3)))
    out += [str(m), " ".join(xs), " ".join(ys)]
print("\n".join(out))
