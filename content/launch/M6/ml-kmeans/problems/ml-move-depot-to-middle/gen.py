import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, k, d, span, kind = A[0], A[1], A[2], A[3], A[4], A[5], A[6]
out = [str(t)]
for _ in range(t):
    m = n if kind == "full" else rng.randint(1, n)
    q = k if kind == "full" else rng.randint(1, k)
    w = d if kind == "full" else rng.randint(1, d)
    out.append("%d %d %d" % (m, q, w))
    for _ in range(m):
        out.append(" ".join(str(rng.randint(-span, span)) for _ in range(w)))
    if kind == "few":
        some = [rng.randrange(q) for _ in range(2)]
        owner = [rng.choice(some) for _ in range(m)]
    elif kind == "one":
        owner = [q - 1] * m
    else:
        owner = [rng.randrange(q) for _ in range(m)]
    out.append(" ".join(map(str, owner)))
    for _ in range(q):
        out.append(" ".join(str(rng.randint(-span, span)) for _ in range(w)))
print("\n".join(out))
