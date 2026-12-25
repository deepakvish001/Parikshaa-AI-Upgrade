import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
if kind == "tiny":
    a, b = rng.randint(1, 4), rng.randint(1, 4)
    u, v, k = rng.randint(1, a), rng.randint(1, b), rng.randint(1, 12)
elif kind == "small":
    a, b = rng.randint(1, 30), rng.randint(1, 30)
    u, v, k = rng.randint(1, a), rng.randint(1, b), rng.randint(1, 200)
elif kind == "shared":
    g = rng.randint(2, 6)
    a, b = g * rng.randint(1, 6), g * rng.randint(1, 6)
    u, v, k = rng.randint(1, a), rng.randint(1, b), rng.randint(1, 150)
elif kind == "full":
    a, b = rng.randint(1, 25), rng.randint(1, 25)
    u, v, k = a, rng.randint(1, b), rng.randint(1, 200)
elif kind == "one":
    a, b = rng.randint(2, 25), rng.randint(2, 25)
    u, v, k = 1, 1, rng.randint(1, 100)
elif kind == "large":
    a, b = rng.randint(500000, 10**6), rng.randint(500000, 10**6)
    u, v, k = rng.randint(1, a), rng.randint(1, b), rng.randint(500000, 10**6)
elif kind == "narrow":
    a, b = 10**6 - rng.randint(0, 50), 10**6 - rng.randint(51, 99)
    u, v, k = rng.randint(1, 3), rng.randint(1, 3), 10**6 - rng.randint(0, 9)
else:
    a, b = rng.randint(1000, 10**6), rng.randint(1000, 10**6)
    u, v, k = rng.randint(1, 30), rng.randint(1, b), rng.randint(1, 10**6)
print(a, u, b, v, k)
