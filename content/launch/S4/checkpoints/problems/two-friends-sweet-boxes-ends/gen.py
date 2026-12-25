import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, v, d = A[1], A[2], A[3]
kind = A[4] if len(A) > 4 else "random"
print(n, d)
if kind == "same":
    print(*[v] * n)
else:
    print(*arr(n, 1, v))
