import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, cap0, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    cap = cap0 if kind in ("full", "rare", "long") else rng.randint(1, cap0)
    alpha = rng.choice(["0.1", "0.05", "0.01"] if kind in ("small", "saw") else ["0.1", "0.05", "0.01", "0.005", "0.001"])
    want = rng.randint(50, 99) / 100
    if kind == "saw":
        p = rng.randint(65, 99) / 100
        q = round(1 - p, 2)
        cap = max(cap, cap0 // 2)
    elif kind == "full":
        r = rng.uniform(0.05, 0.3)
        e = (8 * r / (cap0 * rng.uniform(0.3, 1.3))) ** 0.5
        p, q = (r + e) / 2, (r - e) / 2
    elif kind == "long":
        p, q = 0.0512, 0.0498
    elif kind == "rare":
        p = 6 / cap0 * rng.uniform(1, 4)
        q = p * rng.choice([0, 0.1, 0.2])
    else:
        p = rng.randint(35, 95) / 100
        q = rng.randint(0, int(min(100 - p * 100, p * 30))) / 100
        cap = max(cap, cap0 // 2)
    if q >= p:
        q = 0
    out.append("%.6g %.6g %s %.2f %d" % (round(p, 6), round(q, 6), alpha, want, cap))
print("\n".join(out))
