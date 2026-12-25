import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
if kind == "any":
    k = rng.randint(1, n)
elif kind == "one":
    k = 1
elif kind == "all":
    k = n
elif kind == "near":
    k = max(1, n - rng.randint(1, 3))
elif kind == "two":
    k = min(n, 2)
elif kind == "half":
    k = max(1, n // 2)
else:
    k = min(n, rng.randint(3, 40))
print(n, k)
