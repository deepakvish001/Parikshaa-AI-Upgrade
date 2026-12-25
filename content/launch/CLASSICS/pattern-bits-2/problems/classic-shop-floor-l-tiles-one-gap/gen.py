import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
if kind == "small":
    k = rng.choice([2, 3, 3, 3])
    print(k, rng.randint(1, 1 << k), rng.randint(1, 1 << k))
elif kind == "large":
    k = rng.choice([6, 7, 8])
    print(k, rng.randint(1, 1 << k), rng.randint(1, 1 << k))
else:
    print(A[2], A[3], A[4])
