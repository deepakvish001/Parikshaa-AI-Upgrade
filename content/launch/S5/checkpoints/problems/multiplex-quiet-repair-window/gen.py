import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, T, c, width = A[1], A[2], A[3], A[4]
print(n, T, c)
for _ in range(n):
    s = rng.randint(0, T - 1)
    print(s, min(T, s + rng.randint(1, width)))
