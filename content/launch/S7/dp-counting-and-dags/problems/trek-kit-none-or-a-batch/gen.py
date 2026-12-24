import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, w, kind = A[1], A[2], A[3]
print(n, w)
for _ in range(n):
    if kind == "wide":
        print(1, 1, 10**4)
    elif kind == "light":
        print(rng.randint(1, 3), rng.randint(1, 3), 10**4)
    else:
        size = rng.randint(1, max(1, w // 2))
        lo = rng.randint(1, 4)
        print(size, lo, lo + rng.randint(0, 5))
