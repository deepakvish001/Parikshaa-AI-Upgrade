import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, k, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    m = n if kind in ("full", "skew") else rng.randint(1, n)
    q = k if kind in ("full", "skew") else rng.randint(1, k)
    if kind == "one":
        c = rng.randrange(q)
        first = [c] * m
        second = list(first)
        if rng.random() < 0.5:
            second[rng.randrange(m)] = rng.randrange(q)
    elif kind == "against":
        first = [rng.randrange(q) for _ in range(m)]
        second = [(x + 1) % q if rng.random() < 0.9 else x for x in first]
    else:
        weight = [rng.random() ** (6 if kind == "skew" else 2) + 0.001 for _ in range(q)]
        first = rng.choices(range(q), weight, k=m)
        other = rng.choices(range(q), k=m)
        keep = rng.random()
        second = [x if rng.random() < keep else y for x, y in zip(first, other)]
    out += ["%d %d" % (m, q), " ".join(map(str, first)), " ".join(map(str, second))]
print("\n".join(out))
