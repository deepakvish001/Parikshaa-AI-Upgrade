import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    m = n if kind == "full" else rng.randint(1, n)
    d = rng.randint(1, 2)
    top = 100000 if kind in ("full", "wide") else rng.choice([2, 4, 9])
    trays = rng.randint(2, 10)
    k = rng.randint(1, m)
    if kind == "one":
        k = 1
    if kind == "all":
        k = m
    if kind == "full":
        k = rng.randint(m // 4, m // 2)
    if kind == "votes":
        k = min(m, rng.choice([2, 4, 6]))
    out.append("%d %d %d" % (m, d, k))
    for _ in range(m):
        out.append(" ".join(str(rng.randint(0, top)) for _ in range(d)) + " %d" % rng.randrange(trays))
    out.append(" ".join(str(rng.randint(0, top)) for _ in range(d)))
print("\n".join(out))
