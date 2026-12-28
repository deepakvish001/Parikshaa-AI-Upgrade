import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    m = n if kind == "full" else rng.randint(1, n)
    d = 4 if kind == "full" else rng.randint(1, 4)
    size = rng.randint(1, m + 2)
    keep = rng.randint(0, 1)
    if kind == "exact":
        size = rng.randint(1, 4)
        m = size * rng.randint(1, max(1, n // size))
    if kind == "one":
        m = size * rng.randint(1, 3) + 1
        size = max(2, size)
    if kind == "drop":
        keep = 0
    if kind == "full":
        size = rng.choice([3, 7, 32, 64])
    order = list(range(m))
    rng.shuffle(order)
    out.append("%d %d %d %d" % (m, d, size, keep))
    for _ in range(m):
        out.append(" ".join("%.2f" % (rng.randint(-900, 900) / (100 if kind == "full" else 10)) for _ in range(d)))
    out.append(" ".join("%.2f" % (rng.randint(-9000, 9000) / 100) for _ in range(m)))
    out.append(" ".join(map(str, order)))
print("\n".join(out))
