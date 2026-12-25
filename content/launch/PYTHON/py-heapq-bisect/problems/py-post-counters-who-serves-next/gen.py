import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

k, n, kind = A[1], A[2], A[3]
print(k, n)
a = 0
for i in range(n):
    if kind == "burst":
        a, d = 0, rng.randint(1, 5)
    elif kind == "equal":
        a, d = 0, 7
    elif kind == "gaps":
        a += rng.randint(5, 20)
        d = rng.randint(1, 6)
    elif kind == "huge":
        a, d = 10**9, 10**9
    else:
        a += rng.randint(0, 3)
        d = rng.randint(1, 9)
    print(a, d)
