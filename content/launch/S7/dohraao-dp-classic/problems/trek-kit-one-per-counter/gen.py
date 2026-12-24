import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

c, B, k, price = A[1], A[2], A[3], A[4]
print(c, B)
for _ in range(c):
    n = k if A[5] else rng.randint(1, k)
    row = [n]
    for _ in range(n):
        row += [rng.randint(1, price), rng.randint(0, 100)]
    print(*row)
