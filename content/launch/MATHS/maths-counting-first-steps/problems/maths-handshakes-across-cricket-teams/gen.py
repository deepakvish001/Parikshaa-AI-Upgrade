import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

k, kind = A[1], A[2]
if kind == "max":
    print(k, 100)
    print(*[1000] * k)
elif kind == "ones":
    print(k, rng.randint(0, 3))
    print(*[1] * k)
else:
    print(k, rng.choice([0, 0, 1, 2, 5, 100]))
    top = 1000 if kind == "big" else 6
    print(*[rng.randint(1, top) for _ in range(k)])
