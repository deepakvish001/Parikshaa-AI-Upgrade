import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, top, kind = A[0], A[1], A[2], A[3]
out = [str(q)]
for _ in range(q):
    p, g = rng.randint(1, top), rng.randint(1, top)
    if kind == "one":
        g = 1
    if kind == "short":
        p = rng.randint(1, 3)
    if kind == "full":
        p, g = top - rng.randint(0, 999), top - rng.randint(0, 999)
    out.append("%d %d" % (p, g))
print("\n".join(out))
