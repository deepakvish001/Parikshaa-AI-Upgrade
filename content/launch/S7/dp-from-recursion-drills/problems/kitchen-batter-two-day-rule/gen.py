import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n = A[1]
if n < 0:
    n = -n
print(n, rng.randint(1, 100), rng.randint(1, 100), rng.randint(1, 100), rng.randint(1, 100))
