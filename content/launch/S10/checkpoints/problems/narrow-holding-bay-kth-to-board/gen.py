import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
x = rng.randint(1, n)
k = rng.randint(1, n)
if kind == "first":
    x = 1
elif kind == "last":
    x = n
elif kind == "early":
    k = 1
elif kind == "late":
    k = n
elif kind == "same":
    k = x
elif kind == "half":
    x = (n + 1) // 2
    k = x
elif kind == "cross":
    x = 1
    k = n
elif kind == "back":
    x = n
    k = 1
elif kind == "mid":
    x = max(1, n // 2 + rng.randint(-2, 2))
    k = max(1, min(n, n // 2 + rng.randint(-2, 2)))
print(n, x, k)
