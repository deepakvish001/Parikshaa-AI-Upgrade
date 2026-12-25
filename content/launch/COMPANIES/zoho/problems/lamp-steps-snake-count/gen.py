import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m = A[1], A[2]
if n == 0:
    n = rng.randint(1, 12)
if m == 0:
    m = rng.randint(1, 9)
print(n, m)
