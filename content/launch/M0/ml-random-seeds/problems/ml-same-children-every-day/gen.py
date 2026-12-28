import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, days, n, k, kind = A[0], A[1], A[2], A[3], A[4], A[5]
out = [str(t)]
for _ in range(t):
    if kind == "full":
        d, m, h = days, n, k
    else:
        d, m = rng.randint(1, days), rng.randint(1, n)
        h = rng.randint(1, min(m, k))
        if kind == "all":
            h = m = min(m, k)
        if kind == "one":
            h = 1
    out.append("%d %d %d %d" % (rng.randint(0, 10 ** 9), d, m, h))
print("\n".join(out))
