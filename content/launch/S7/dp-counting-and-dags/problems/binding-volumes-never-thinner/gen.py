import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
print(n)
if kind == "same":
    print(*[7] * n)
elif kind == "rise":
    print(*[min(10**6, i + 1) for i in range(n)])
elif kind == "fall":
    print(*[10**6 - i for i in range(n)])
else:
    top = 3 if kind == "tiny" else 10**6
    print(*arr(n, 1, top))
