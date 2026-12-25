import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
top = 10**18
if kind == "small":
    lo = rng.randint(1, 300)
    hi = lo + rng.randint(0, 1500)
    m = rng.randint(1, 20)
elif kind == "none":
    lo = rng.randint(1, 50)
    hi = lo + rng.randint(0, 30)
    m = rng.randint(30, 100)
elif kind == "one":
    lo = rng.randint(1, 5000)
    hi = lo
    m = rng.randint(1, 9)
elif kind == "large":
    a, b = rng.randint(1, top), rng.randint(1, top)
    lo, hi = min(a, b), max(a, b)
    m = rng.randint(1, 100)
else:
    lo = rng.randint(1, 1000)
    hi = top - A[0] % 7
    m = A[2]
print(lo, hi, m)
