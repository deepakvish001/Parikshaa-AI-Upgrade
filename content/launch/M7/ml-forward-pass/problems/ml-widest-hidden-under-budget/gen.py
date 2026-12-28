import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import math

seed, t, kind = A[0], A[1], A[2]
out = [str(t)]


def used(d, c, depth, bias, h):
    return (d + bias) * h + (depth - 1) * (h + bias) * h + (h + bias) * c


for _ in range(t):
    bias = rng.randint(0, 1)
    if kind in ("small", "one", "tight", "none"):
        d, c, depth = rng.randint(1, 8), rng.randint(1, 8), rng.randint(1, 5)
        if kind == "one":
            depth = 1
        budget = rng.randint(1, 600)
        if kind == "tight":
            budget = max(1, used(d, c, depth, bias, rng.randint(1, 15)) + rng.randint(-1, 1))
        if kind == "none":
            budget = max(1, used(d, c, depth, bias, 1) + rng.randint(-3, 3))
    else:
        d, c = rng.randint(1, 10 ** rng.randint(1, 6)), rng.randint(1, 10 ** rng.randint(1, 6))
        depth = rng.choice([1, 2, 3, rng.randint(4, 1000)])
        budget = rng.randint(10 ** 17, 10 ** 18)
        if kind == "edge":
            depth = rng.choice([2, 3, 4, 7])
            top = math.isqrt(10 ** 18 // depth) - 10 ** 7
            budget = used(d, c, depth, bias, rng.randint(top // 2, top)) - 1
    out.append("%d %d %d %d %d" % (d, c, depth, bias, budget))
print("\n".join(out))
