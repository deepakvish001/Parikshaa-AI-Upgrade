import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, high, kind = A[1], A[2], A[3]
if kind == "rise":
    a = [min(i + 1, 100000) for i in range(n)]
elif kind == "fall":
    a = [min(n - i, 100000) for i in range(n)]
else:
    a = [rng.randint(1, high) for _ in range(n)]
print(n)
print(*a)
