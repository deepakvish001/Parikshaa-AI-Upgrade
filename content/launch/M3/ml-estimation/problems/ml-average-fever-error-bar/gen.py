import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, d, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    a = n if kind == "full" else rng.randint(1, n)
    b = d if kind == "full" else rng.randint(1, d)
    if kind == "one":
        a = 1
    if kind == "two":
        a = 2
    z = rng.choice([0, 1, 1.64, 1.96, 2.58, 5])
    base = [rng.randint(-900, 900) for _ in range(b)]
    size = [rng.choice([0, 0.05, 1, 40]) for _ in range(b)]
    out.append("%d %d %.2f" % (a, b, z))
    for _ in range(a):
        out.append(" ".join("%.2f" % (base[j] + size[j] * rng.uniform(-1, 1)) for j in range(b)))
print("\n".join(out))
