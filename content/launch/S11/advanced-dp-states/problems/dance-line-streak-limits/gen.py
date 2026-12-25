import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
if kind == "small":
    print(rng.randint(1, 8), rng.randint(1, 4), rng.randint(1, 4))
elif kind == "skew":
    print(rng.randint(5, 8), *rng.choice([(1, 5), (5, 1), (1, 3), (3, 1)]))
else:
    print(A[2], A[3], A[4])
