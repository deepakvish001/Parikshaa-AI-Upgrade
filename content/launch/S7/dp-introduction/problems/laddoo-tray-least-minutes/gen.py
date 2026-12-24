import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n = rng.randint(A[1], A[2])
top = A[3]
print(n, rng.randint(1, top), rng.randint(1, top), rng.randint(1, top))
