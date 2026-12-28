import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, a, g, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    n, m = (a, g) if kind == "full" else (rng.randint(1, a), rng.randint(0, g))
    if kind in ("full", "real"):
        low, high = 0.3, 0.7
    else:
        low, high = sorted(rng.choice([0, 0.2, 0.4, 0.5, 0.6, 0.8, 1]) for _ in range(2))
    out.append("%d %d %.3f %.3f" % (n, m, low, high))
    if m == 0:
        continue
    empty = [rng.random() < 0.25 for _ in range(m)]
    for _ in range(n):
        row = []
        crowd = rng.random() < 0.3
        for j in range(m):
            if empty[j] and kind != "full":
                v = 0
            elif kind in ("full", "real"):
                v = 0 if rng.random() < 0.7 else rng.random() ** 2
            elif kind == "crowd":
                v = rng.choice([0.8, 1]) if crowd else rng.choice([0, 0.2])
            else:
                v = rng.choice([0, 0.2, 0.4, 0.5, 0.6, 0.8, 1])
            row.append("%.3f" % v if v else "0")
        out.append(" ".join(row))
print("\n".join(out))
