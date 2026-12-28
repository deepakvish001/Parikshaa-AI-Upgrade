import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, w, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    if kind == "full":
        m, d, p, k = n, 2, 1, w
    else:
        m, d, p, k = rng.randint(1, n), rng.randint(1, 4), rng.randint(1, 3), rng.randint(1, w)
    if kind == "wide":
        k = m + rng.randint(-1, 2)
        k = max(1, k)
    top = 99.99 if kind == "big" else 2.0
    out.append("%d %d %d %d" % (m, d, p, k))
    for cols, high in ((d, top), (d, top), (p, 50.0)):
        for _ in range(m):
            out.append(" ".join("%.2f" % rng.uniform(-high, high) for _ in range(cols)))
print("\n".join(out))
