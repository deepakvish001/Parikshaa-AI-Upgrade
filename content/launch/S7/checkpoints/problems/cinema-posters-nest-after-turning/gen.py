import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, hi = A[1], A[2]
chain = len(A) > 3
print(n)
for i in range(n):
    if chain:
        print(i + 2, i + 1) if rng.randint(0, 1) else print(i + 1, i + 2)
    else:
        print(rng.randint(1, hi), rng.randint(1, hi))
