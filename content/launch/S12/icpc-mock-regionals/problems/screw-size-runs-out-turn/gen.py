import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


m, total, kind = A[1], A[2], A[3]
if kind == "small":
    c = arr(m, 1, 3)
elif kind == "equal":
    c = [rng.randint(1, 3)] * m
elif kind == "heavy":
    c = [rng.randint(6, 9)] + [1] * (m - 1)
elif kind == "light":
    c = [1] + arr(m - 1, 2, 4)
else:
    if kind == "first":
        c = [total - (m - 1)] + [1] * (m - 1)
    elif kind == "one":
        c = [1] + [(total - 1) // (m - 1)] * (m - 1)
    elif kind == "flat":
        c = [total // m] * m
    else:
        cuts = sorted(rng.sample(range(1, total), m - 1))
        c = [b - a for a, b in zip([0] + cuts, cuts + [total])]
print(m)
print(*c)
