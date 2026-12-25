import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
print(n)
for i in range(n):
    if kind == "big":
        print(rng.randint(900, 1000), rng.randint(90000, 100000))
    elif kind == "max":
        print(1000, 100000)
    elif kind == "zero":
        print(rng.choice([0, 0, 1]), rng.randint(1, 100))
    else:
        print(rng.randint(0, 5), rng.randint(1, 10))
