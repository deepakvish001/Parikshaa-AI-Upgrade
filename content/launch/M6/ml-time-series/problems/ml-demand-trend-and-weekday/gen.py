import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    m = n if kind in ("full", "wide") else rng.randint(4, n)
    p = rng.randint(2, max(2, min(m // 2, 5000)))
    if kind == "even":
        p = 2 * rng.randint(1, max(1, m // 4))
    if kind == "tight":
        p = m // 2
    if kind == "wide":
        p = min(5000, m // 3) - rng.randint(0, 1)
    if kind == "full":
        p = rng.choice([7, 12, 365])
    slope = rng.choice([0, 0, 3, -3]) if kind != "steep" else rng.choice([40, -40])
    shape = [rng.randint(0, 2000) / 10 for _ in range(p)]
    x = []
    for i in range(m):
        v = 1000 + slope * (i if slope > 0 else i - m) * (1 if m < 200 else 60 / m) + shape[i % p] + rng.gauss(0, 10)
        x.append("%.2f" % min(10000, max(0, v)))
    out += ["%d %d" % (m, p), " ".join(x)]
print("\n".join(out))
