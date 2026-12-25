import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
if kind == "small":
    n = rng.randint(1, 5)
    k = rng.randint(0, n)
    total = rng.randint(0, 13)
elif kind == "gap":
    n = rng.randint(2, 5)
    k = rng.randint(1, min(3, n - 1))
    total = max(0, k * (k - 1) // 2 + (n - k) * (k - 1) + rng.randint(-1, 4))
elif kind == "zero":
    n = rng.randint(1, 5)
    k = 0
    total = rng.randint(0, 14)
elif kind == "full":
    n = rng.randint(1, 5)
    k = n
    total = max(0, k * (k - 1) // 2 + rng.randint(-1, 1))
elif kind == "rand":
    n = 100000
    k = rng.randint(0, 100000)
    total = rng.randint(k * (k - 1) // 2, 10**10)
elif kind == "onefree":
    n, k, total = 100000, 99999, 10**10
elif kind == "nok":
    n, k, total = 100000, 0, 10**10
elif kind == "one":
    n, k, total = 1, 0, 10**10
elif kind == "few":
    n, k, total = 100000, 1, 10**10
elif kind == "two":
    n, k, total = 2, 1, 10**10
elif kind == "edge":
    n, k = 100000, 50000
    total = k * (k - 1) // 2 + (n - k) * (k - 1) + 1
elif kind == "whole":
    n, k = 100000, 100000
    total = k * (k - 1) // 2
else:
    n, k = 100000, 90000
    total = 10**10
print(n, k, total)
