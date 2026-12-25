import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
top = 10**18


if kind == "small":
    lo = rng.randint(1, 3000)
    hi = lo + rng.randint(0, 3000)
elif kind == "one":
    lo = rng.choice([rng.randint(1, 9), rng.randint(10, 99) // 11 * 11, rng.randint(100, 99999)])
    lo = max(1, lo)
    hi = lo
elif kind == "tens":
    p = 10 ** rng.randint(1, 4)
    lo = max(1, p - rng.randint(0, 40))
    hi = p + rng.randint(0, 200)
elif kind == "large":
    a, b = rng.randint(1, top), rng.randint(1, top)
    lo, hi = min(a, b), max(a, b)
elif kind == "nines":
    lo = rng.randint(1, 99)
    hi = 10 ** A[2] - 1
else:
    lo = rng.randint(1, 1000)
    hi = top - A[0] % 5
print(lo, hi)
