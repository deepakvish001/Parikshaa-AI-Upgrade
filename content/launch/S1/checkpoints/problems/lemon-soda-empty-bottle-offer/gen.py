import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, k = A[1], A[2]
print(rng.randint(1, n), rng.randint(2, k))
