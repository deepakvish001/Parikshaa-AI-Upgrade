import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, m, k, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    full = kind == "full"
    mm = m if full else rng.randint(1, m)
    kk = k if full else rng.randint(1 if kind == "mix" else 2, k)
    parts = [rng.randint(1, 5) for _ in range(mm)]
    if kind == "rare":
        parts = [0 if rng.random() < 0.4 else rng.choice([1, 40]) for _ in range(mm)]
        parts[0] += 1
    total = sum(parts)
    out += ["%d %d" % (mm, kk), " ".join("%.12f" % (p / total) for p in parts)]
    top = 4 if kind in ("full", "sharp", "rare") else 1.5
    for _ in range(mm):
        calm = rng.random() < 0.5
        out.append(" ".join("%g" % round(rng.uniform(-top, top) * (0.1 if calm else 1), 2) for _ in range(kk)))
    for _ in range(mm):
        base = rng.uniform(-10, 10)
        out.append(" ".join("%g" % round(base + rng.uniform(-10, 10), 1) for _ in range(kk)))
print("\n".join(out))
