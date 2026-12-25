import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, mode = A[1], A[2]
print(n)
for i in range(n):
    if mode == "chain":
        print(i, i + 1)
    elif mode == "nest":
        print(i, 10**9 - i)
    else:
        top = 12 if n < 100 else (10**9 if mode == "wide" else 5 * n)
        a = rng.randint(0, top - 1)
        b = rng.randint(a + 1, top) if mode == "wide" or n < 100 else min(top, a + rng.randint(1, 200))
        print(a, b)
