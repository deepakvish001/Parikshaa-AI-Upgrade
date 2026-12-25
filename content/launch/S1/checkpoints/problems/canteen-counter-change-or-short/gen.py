import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, top = A[1], A[2]
print(t)
for _ in range(t):
    print(rng.randint(1, top), rng.randint(0, top))
