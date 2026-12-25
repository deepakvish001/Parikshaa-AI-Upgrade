import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, a, b, kind = A[1], A[2], A[3], A[4]
top = 3 if kind == "dup" else 1000000
print(n, a, b)
if kind == "sorted":
    print(*range(1, n + 1))
else:
    print(*[rng.randint(1, top) for _ in range(n)])
