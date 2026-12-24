import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, days, span = A[1], A[2], A[3], A[4]
print(n, m)
for _ in range(n):
    s = rng.randint(1, days)
    print(s, s + rng.randint(0, span))
