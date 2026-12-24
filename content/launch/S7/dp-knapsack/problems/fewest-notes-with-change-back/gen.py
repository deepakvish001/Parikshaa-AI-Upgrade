import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, x, top, step = A[1], A[2], A[3], A[4]
print(n, x)
print(*[step * v for v in rng.sample(range(1, top // step + 1), n)])
