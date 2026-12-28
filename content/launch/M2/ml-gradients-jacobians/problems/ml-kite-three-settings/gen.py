import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    m = n if kind == "full" else rng.randint(1, n)
    out.append(str(m))
    for _ in range(m):
        if kind == "corner":
            s = [rng.choice([10, 50, 200]), rng.choice([0, 30, 60, 90]), 90 * rng.randint(0, 4)]
        else:
            s = [round(rng.uniform(10, 200), 2), round(rng.uniform(0, 90), 2), round(rng.uniform(0, 360), 2)]
        d = [round(rng.uniform(-5, 5), 2), round(rng.uniform(-10, 10), 2), round(rng.uniform(-10, 10), 2)]
        if kind == "one":
            k = rng.randint(0, 2)
            d = [v if i == k else 0 for i, v in enumerate(d)]
        if kind == "small":
            d = [round(v / 20, 2) for v in d]
        out.append(" ".join("%g" % v for v in s + d))
print("\n".join(out))
