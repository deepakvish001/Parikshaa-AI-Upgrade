import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, v, kind = A[1], A[2], A[3]
if kind == "zero":
    print(n, 0)
    print(*[0] * n)
elif kind == "same":
    x = rng.randint(1, v)
    print(n, rng.choice([0, x]))
    print(*[x] * n)
else:
    print(n, rng.randint(0, v))
    print(*arr(n, 0, v))
