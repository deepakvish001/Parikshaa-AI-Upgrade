import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]


def two(v):
    return "%.2f" % (v / 100)


for _ in range(t):
    m, s, k = (n if kind == "full" else rng.randint(1, n) for _ in range(3))
    wide = {"wild": 5000, "full": 300}.get(kind, 200)
    tau = rng.randint(5, 500) if kind == "wild" else rng.choice([10, 25, 50, 100, 200])
    beta = rng.randint(1, 500) if kind == "wild" else rng.choice([10, 50, 100, 200])
    c = rng.choice([50, 100, 120, 150, 300])
    out.append("%d %d %d %s %s %s" % (m, s, k, two(tau), two(beta), two(c)))
    for _ in range(2):
        out.append(" ".join(two(rng.randint(-wide, wide)) for _ in range(m)))
    out.append(" ".join(two(rng.randint(-wide, wide)) for _ in range(s)))
    share = {"ups": 1.0, "downs": 0.0, "rare": 0.05, "full": 0.2}.get(kind, 0.5)
    out.append(" ".join("1" if rng.random() < share else "0" for _ in range(s)))
    shift = {"low": -120, "full": 80}.get(kind, 0)
    out.append(" ".join(two(max(-5000, min(5000, rng.randint(-wide, wide) + shift))) for _ in range(k)))
print("\n".join(out))
