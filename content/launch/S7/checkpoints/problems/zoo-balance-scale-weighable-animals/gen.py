import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, s = A[1], A[2]
print(n)
if len(A) > 3:
    print(*[A[3]] * n)
else:
    print(*[rng.randint(1, max(1, s // n)) for _ in range(n)])
