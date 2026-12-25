import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

R, q, kind = A[1], A[2], A[3]
print(R, q)
for i in range(q):
    if kind == "all":
        lo, hi = -R, R
    elif kind == "one":
        lo = hi = rng.choice([-R, R, 0, rng.randint(-R, R)])
    elif kind == "wide":
        lo, hi = -R + rng.randint(0, R // 20), R - rng.randint(0, R // 20)
    elif kind == "top":
        lo, hi = R - rng.randint(0, min(R, 3)), R
    else:
        lo, hi = sorted((rng.randint(-R, R), rng.randint(-R, R)))
    print(lo, hi)
