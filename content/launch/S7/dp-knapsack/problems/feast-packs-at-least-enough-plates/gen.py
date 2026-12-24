import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, P, mp, mc = A[1], A[2], A[3], A[4]
print(n, P)
for _ in range(n):
    print(rng.randint(1, mp), rng.randint(1, mc))
