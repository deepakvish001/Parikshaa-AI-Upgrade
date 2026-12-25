import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, budget, hi = A[1], A[2], A[3]
print(n, budget)
for _ in range(n):
    print(rng.randint(1, hi), rng.randint(1, 5))
