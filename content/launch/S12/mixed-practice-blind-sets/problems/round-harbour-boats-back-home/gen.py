import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

from math import gcd
kind = A[1]
if kind == "small":
    n = rng.randint(1, 60)
    D = rng.randint(1, 80)
    a = rng.randint(1, 100)
elif kind == "power":
    n = rng.choice([2, 3, 5, 7]) ** rng.randint(1, 5)
    while n > 250:
        n = rng.choice([2, 3, 5, 7]) ** rng.randint(1, 4)
    D = rng.randint(1, 200)
    a = rng.randint(1, 300)
else:
    n = A[2]
    D = A[3]
    a = A[4] if A[4] else rng.randint(2, 10**12)
while gcd(a, n) != 1:
    a = a + 1 if a < 10**12 else 1
print(n, a, D)
