import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, d, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    m = n if kind == "full" else rng.randint(1, n)
    w = d if kind == "full" else rng.randint(1, d)
    c = {"zero": 0.0, "one": 1.0}.get(kind, round(rng.uniform(0, 100 if kind == "full" else 5), 4))
    top = 100 if kind == "full" else 6
    out.append("%d %d %.4f" % (m, w, c))
    for _ in range(m):
        out.append(" ".join("%.2f" % (rng.uniform(-top, top) if rng.random() > 0.1 else 0) for _ in range(w)))
print("\n".join(out))
