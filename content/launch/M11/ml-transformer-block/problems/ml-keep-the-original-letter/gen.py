import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, L, T, d, kind = A[0], A[1], A[2], A[3], A[4], A[5]
out = [str(t)]
for _ in range(t):
    l, w, e = (L, T, d) if kind in ("full", "deep") else (rng.randint(1, L), rng.randint(1, T), rng.randint(1, d))
    size = {"small": 0.3, "big": 20.0}.get(kind, 1.0) if kind != "deep" else 0.2
    out.append("%d %d %d" % (l, w, e))
    for _ in range(w):
        out.append(" ".join("%.3f" % rng.uniform(-2, 2) for _ in range(e)))
    for _ in range(l * e):
        out.append(" ".join("%.3f" % rng.uniform(-size, size) for _ in range(e)))
print("\n".join(out))
