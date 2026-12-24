import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, top, kind = A[1], A[2], A[3]
print(n)
for i in range(1, n + 1):
    if kind == "up":
        print(i, i)
    else:
        print(rng.randint(1, top), rng.randint(1, top))
