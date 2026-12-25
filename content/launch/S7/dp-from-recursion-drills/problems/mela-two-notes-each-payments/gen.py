import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, amount, top = A[1], A[2], A[3]
print(n, amount)
print(*rng.sample(range(1, top + 1), n))
