import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, restarts = A[1], A[2], A[3]
print(n, rng.randint(1, 2147483646), q)
for i in range(q):
    if i != 0 and rng.randrange(1000) < restarts:
        print("R")
    else:
        print("D")
