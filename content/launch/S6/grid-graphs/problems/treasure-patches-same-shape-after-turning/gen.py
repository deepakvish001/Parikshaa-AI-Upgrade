import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, p = A[1], A[2], A[3]
print(n, m)
if p < 0:
    for r in range(n):
        print("".join("#" if (r + c) % 2 == 0 else "." for c in range(m)))
else:
    for r in range(n):
        print("".join("#" if rng.randint(1, 100) <= p else "." for _ in range(m)))
