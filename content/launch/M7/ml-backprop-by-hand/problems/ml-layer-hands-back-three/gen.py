import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, p, q, kind = A[0], A[1], A[2], A[3], A[4], A[5]
out = [str(t)]
for _ in range(t):
    if kind == "full":
        a, b, c = n, p, q
    elif kind == "square":
        a = b = c = rng.randint(2, n)
    else:
        a, b, c = rng.randint(1, n), rng.randint(1, p), rng.randint(1, q)
    out.append("%d %d %d" % (a, b, c))
    for rows, cols in ((a, b), (b, c), (a, c)):
        for _ in range(rows):
            if kind == "big":
                row = ["%.1f" % rng.uniform(-1000, 1000) for _ in range(cols)]
            elif kind in ("small", "square"):
                row = [str(rng.randint(-4, 4)) for _ in range(cols)]
            else:
                row = ["%.2f" % rng.gauss(0, 2) for _ in range(cols)]
            out.append(" ".join(row))
print("\n".join(out))
