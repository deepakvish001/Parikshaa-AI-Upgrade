import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, s, vmax, cmax = A[1], A[2], A[3], A[4]
print(n, s)
for i in range(n):
    print(rng.randint(1, vmax), rng.randint(1, cmax))
