import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, high = A[1], A[2]
print(n)
if high == 0:
    print(*range(1, n + 1))
else:
    print(*[rng.randint(1, high) for _ in range(n)])
