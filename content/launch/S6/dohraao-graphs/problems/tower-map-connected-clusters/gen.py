import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

r, c, p = A[1], A[2], A[3]
print(r, c)
for i in range(r):
    print("".join("#" if rng.randint(1, 100) <= p else "." for j in range(c)))
