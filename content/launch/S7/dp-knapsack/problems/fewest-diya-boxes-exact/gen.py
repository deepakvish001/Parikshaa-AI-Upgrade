import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, x, low, top = A[1], A[2], A[3], A[4]
print(n, x)
print(*[rng.randint(low, top) for _ in range(n)])
