import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

top, kind = A[1], A[2]
n = rng.randint(1, top)
k = rng.randint(1, 7)
m = rng.randint(0, k)
if kind == "short":
    k = rng.randint(4, 7)
    n = rng.randint(1, k - 1)
    m = rng.randint(0, k - 2)
elif kind == "none":
    m = 0
elif kind == "free":
    m = k
elif kind == "one":
    k = rng.randint(2, 7)
    m = 1
elif kind == "almost":
    k = rng.randint(2, 7)
    m = k - 1
elif kind == "wide":
    k, n = 7, top - rng.randint(0, 5)
    m = rng.randint(3, 6)
elif kind == "half":
    k, m, n = 7, 3, top - rng.randint(0, 5)
elif kind == "far":
    n = top - rng.randint(0, 5)
    k = rng.randint(5, 7)
    m = rng.randint(2, k - 1)
print(n, k, m)
