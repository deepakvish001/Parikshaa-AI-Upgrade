import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, k, g, top, longest, pay = A[1], A[2], A[3], A[4], A[5], A[6]
print(n, k, g)
for _ in range(n):
    if longest == 0:
        l = rng.randint(0, 100)
        r = rng.randint(top - 100, top)
    else:
        l = rng.randint(0, top - 1)
        r = min(top, l + rng.randint(1, longest))
    print(l, r, rng.randint(1, pay))
