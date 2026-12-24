import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, g, span, length = A[1], A[2], A[3], A[4]
print(n, g)
for _ in range(n):
    s = rng.randint(0, span)
    print(s, min(10**9, s + rng.randint(1, length)))
