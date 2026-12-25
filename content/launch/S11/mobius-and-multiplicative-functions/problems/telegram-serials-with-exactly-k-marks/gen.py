import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
if kind == "small":
    print(rng.randint(1, n), rng.choice([0, 1, 1, 2, 2, 3]))
elif kind == "rand":
    print(rng.randint(n // 2, n), rng.randint(0, 4))
else:
    print(n, A[3])
