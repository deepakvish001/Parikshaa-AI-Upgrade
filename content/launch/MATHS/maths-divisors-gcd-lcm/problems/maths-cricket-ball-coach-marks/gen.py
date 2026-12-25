import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
if kind == "small":
    n = rng.randint(1, A[2])
    m = rng.randint(1, n)
elif kind == "all":
    n = rng.randint(1, A[2])
    m = 1
elif kind == "large":
    n = rng.randint(10**9, 10**10)
    m = rng.choice([1, rng.randint(1, 1000), rng.randint(1, 10**5)])
elif kind == "max":
    n = 10**10 - rng.randint(0, 50)
    m = rng.randint(1, 30)
elif kind == "mid":
    n = 10**10 - rng.randint(0, 10**6)
    m = rng.randint(2, 200000)
else:
    n = rng.randint(10**9, 10**10)
    m = n // rng.randint(2, 9) + rng.randint(0, 5)
print(n, m)
