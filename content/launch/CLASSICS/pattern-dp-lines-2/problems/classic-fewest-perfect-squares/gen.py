import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n = A[1]
if n == 0:
    n = rng.randint(10000, 45000)
print(n)
