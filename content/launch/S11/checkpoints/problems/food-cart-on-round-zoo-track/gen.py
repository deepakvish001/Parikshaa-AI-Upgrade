import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, k, m, kind = A[1], A[2], A[3], A[4]
from math import gcd
if kind == "coprime":
    while gcd(k, n) != 1:
        k += 1
g = gcd(k, n)
if kind == "bad":
    xs = [rng.randrange(n) // g * g for _ in range(m)]
    if g > 1:
        xs[rng.randrange(m)] = rng.randrange(n // g) * g + rng.randint(1, g - 1)
elif kind == "zero":
    xs = [0] * m
elif kind == "any":
    xs = [rng.randrange(n) for _ in range(m)]
else:
    xs = [rng.randrange(n // g) * g for _ in range(m)]
if kind == "late":
    xs[rng.randrange(m)] = (n - k % n) % n
print(n, k, m)
print(*xs)
