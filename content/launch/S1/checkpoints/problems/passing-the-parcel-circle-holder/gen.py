import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

top = A[1]
n = rng.randint(1, A[2])
print(n, rng.randint(1, n), rng.randint(0, top))
