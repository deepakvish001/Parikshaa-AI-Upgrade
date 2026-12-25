import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

from math import gcd
kind = A[1]
if kind == "random":
    m = rng.randint(A[2], A[3])
    g = rng.randint(1, A[4])
    while gcd(g, m) != 1:
        g = rng.randint(1, A[4])
    print(m, g, rng.randint(A[5], A[6]))
elif kind == "slots":
    # a fixed m with a random multiplier up to A[3]
    m = A[2]
    g = rng.randint(1, A[3])
    while gcd(g, m) != 1:
        g = rng.randint(1, A[3])
    print(m, g, A[4])
else:
    print(A[2], A[3], A[4])
