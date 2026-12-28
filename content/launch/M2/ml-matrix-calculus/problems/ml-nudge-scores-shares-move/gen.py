import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, k, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    full = kind in ("full", "wide")
    m, c = (n, k) if full else (rng.randint(1, n), rng.randint(1, k))
    tau = rng.choice([0.1, 0.5, 2, 7.5, 100]) if kind == "hot" else rng.choice([0.5, 1.5, 2, 3])
    out.append("%d %d %.1f" % (m, c, tau))
    for _ in range(m):
        base = rng.choice([-900, 900]) if kind in ("hot", "full") else 0
        spread = 0 if kind == "even" else rng.choice([1, 4])
        out.append(" ".join("%.2f" % (base + spread * rng.randint(-200, 200) / 100) for _ in range(c)))
    for _ in range(m):
        same = rng.randint(-50, 50)
        top = 1000 if full else 20
        out.append(" ".join("%.2f" % (same if kind == "shift" else rng.randint(-top * 100, top * 100) / 100) for _ in range(c)))
print("\n".join(out))
