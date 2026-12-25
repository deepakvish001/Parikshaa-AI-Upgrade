import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
if kind == "small":
    n = rng.randint(1, 11)
    s = rng.randint(1, 6)
elif kind == "heavy":
    n = rng.randrange(1, 12, 2)
    s = rng.randint(8, 60)
elif kind == "edge":
    n = rng.randint(3, 12)
    half = n // 2
    s = max(1, half * (n - half) - half * (half - 1) // 2 + rng.randint(-2, 2))
elif kind == "rand":
    n = rng.randint(90000, 100000)
    s = rng.randint(1, 10**9)
elif kind == "light":
    n = rng.randint(90000, 100000)
    s = rng.randint(1, 100)
elif kind == "max":
    n, s = 100000, 10**9
elif kind == "maxodd":
    n, s = 99999, 10**9
elif kind == "one":
    n, s = 100000, 1
elif kind == "oddone":
    n, s = 99999, 1
elif kind == "two":
    n, s = 99998, 10**9 - 1
elif kind == "three":
    n, s = 99997, 2500000000 // 2
    s = 10**9
else:
    n = 99999
    half = n // 2
    s = half * (n - half) - half * (half - 1) // 2
    s = max(1, min(s, 10**9))
print(n, s)
