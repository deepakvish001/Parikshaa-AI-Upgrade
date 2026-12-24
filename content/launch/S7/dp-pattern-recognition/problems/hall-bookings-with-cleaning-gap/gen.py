import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, span, length, gap = A[1], A[2], A[3], A[4]
print(n, gap)
for _ in range(n):
    s = rng.randint(0, span)
    print(s, s + rng.randint(1, length), rng.randint(1, 10**9 if n > 100 else 30))
