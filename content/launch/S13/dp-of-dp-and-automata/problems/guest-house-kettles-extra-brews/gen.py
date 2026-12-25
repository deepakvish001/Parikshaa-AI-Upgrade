import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

k, c, n, d = A[1], A[2], A[3], A[4]
if d < 0:
    d = rng.randint(0, max(1, n // 3))
print(k, c, n, d)
