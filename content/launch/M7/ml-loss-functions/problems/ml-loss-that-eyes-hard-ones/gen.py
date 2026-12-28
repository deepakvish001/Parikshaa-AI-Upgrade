import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    m = n if kind == "full" else rng.randint(1, n)
    focus = 0.0 if kind == "flat" else rng.choice([0.5, 1.0, 2.0, 3.5, 5.0])
    share = rng.choice([0.05, 0.25, 0.4, 0.75])
    size = 1000 if kind == "far" else rng.choice([1, 4, 12])
    part = {"none": 0.0, "all": 1.0, "full": 0.01}.get(kind, 0.4)
    out.append("%d %.2f %.2f" % (m, focus, share))
    out.append(" ".join("%.3f" % rng.uniform(-size, size) for _ in range(m)))
    out.append(" ".join("1" if rng.random() < part else "0" for _ in range(m)))
print("\n".join(out))
