import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, k, kind = A[1], A[2], A[3]
print(n, k)
if kind == "same":
    a = [7] * n
elif kind == "zero":
    a = [0] * n
elif kind == "tail":
    a = [1] * (n - 1) + [100000]
elif kind == "max":
    a = [100000] * n
else:
    a = [rng.randint(0, 9 if kind == "small" else 100000) for _ in range(n)]
print(*a)
