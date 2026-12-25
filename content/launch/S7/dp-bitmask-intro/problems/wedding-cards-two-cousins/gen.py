import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, top = A[1], A[2]
print(n)
for i in range(n + 1):
    print(*[0 if i == j else rng.randint(max(1, top // A[3]), top) for j in range(n + 1)])
