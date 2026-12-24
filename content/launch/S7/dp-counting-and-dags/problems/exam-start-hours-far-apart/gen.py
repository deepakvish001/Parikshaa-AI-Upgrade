import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, h, g = A[1], A[2], A[3]
print(n, h, g)
for _ in range(n):
    if A[4] == "full":
        print(1, h)
    else:
        x, y = rng.randint(1, h), rng.randint(1, h)
        print(min(x, y), max(x, y))
