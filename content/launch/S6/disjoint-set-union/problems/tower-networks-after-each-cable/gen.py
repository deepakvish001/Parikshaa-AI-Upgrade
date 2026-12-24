import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, kind = A[1], A[2], A[3]
print(n, m)
for i in range(m):
    if kind == "chain" and i + 2 <= n:
        print(i + 1, i + 2)
    else:
        print(rng.randint(1, n), rng.randint(1, n))
