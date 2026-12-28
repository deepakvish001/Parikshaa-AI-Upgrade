import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, size, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    p, n = rng.randint(1, size), rng.randint(1, size)
    if kind == "square":
        p = n = rng.randint(2, size)
    if kind == "wide":
        p, n = rng.randint(1, 3), size
    if kind == "tall":
        p, n = size, rng.randint(1, 3)
    if kind == "full":
        p = n = size
    zero = 0.4 if kind == "zeros" else 0.05
    out.append("%d %d" % (p, n))
    for _ in range(p):
        out.append(" ".join("%.3f" % (0 if rng.random() < zero else rng.randint(1, 100000) / 1000) for _ in range(n)))
    out.append(" ".join("%.2f" % (0 if rng.random() < zero else rng.randint(1, 100000) / 100) for _ in range(n)))
print("\n".join(out))
