import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
if kind == "small":
    n = rng.randint(1, 7)
    k = rng.randint(0, n)
    d = rng.randint(0, k)
elif kind == "over":
    n = rng.randint(1, 5)
    k = rng.randint(n + 1, 8)
    d = rng.randint(0, k)
elif kind == "nopost":
    n = rng.randint(2, 8)
    k = rng.randint(1, n)
    d = 0
elif kind == "allpost":
    n = rng.randint(2, 7)
    k = rng.randint(2, n)
    d = k
elif kind == "full":
    n = rng.randint(2, 7)
    k = n
    d = rng.randint(0, k)
elif kind == "large":
    n = rng.randint(1500, 2000)
    k = rng.randint(n // 3, n)
    d = rng.randint(1, k)
elif kind == "half":
    n, k, d = 2000, 1000, 0
elif kind == "orders":
    n, k, d = 2000, 2000, 2000
else:
    n, k, d = 2000, 1500, 500
print(n, k, d)
