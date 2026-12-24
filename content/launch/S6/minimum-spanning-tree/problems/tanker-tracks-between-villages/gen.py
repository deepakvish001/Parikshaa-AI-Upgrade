import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, top = A[1], A[2]
print(n)
for _ in range(n):
    print(rng.randint(0, top), rng.randint(0, top))
