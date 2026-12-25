import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
if kind == "small":
    n = rng.randint(2, n)
elif kind == "composite":
    n = rng.choice([2, 3]) ** rng.randint(1, 5) * rng.choice([1, 3, 5, 7, 11]) * rng.randint(2, 12)
elif kind == "near":
    n = rng.randint(n - 1000, n)
print(n)
