import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, budget, top, joy = A[1], A[2], A[3], A[4]
print(n, budget)
for _ in range(n):
    row = []
    for _ in range(3):
        row += [rng.randint(1, top), rng.randint(0, joy)]
    print(*row)
