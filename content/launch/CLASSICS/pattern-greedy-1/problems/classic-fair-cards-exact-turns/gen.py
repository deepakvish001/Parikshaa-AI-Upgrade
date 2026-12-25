import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


kind = A[3]
n, k = A[1], A[2]
if kind == "mixed":
    v = arr(n, -9, 9)
elif kind == "big":
    v = arr(n, -10**6, 10**6)
elif kind == "negative":
    v = arr(n, -9, -1)
elif kind == "positive":
    v = arr(n, 1, 9)
elif kind == "zeros":
    v = arr(n, -3, 3)
    v[rng.randrange(n)] = 0
elif kind == "same":
    v = [rng.choice([-4, 4])] * n
elif kind == "maxpos":
    v = [10**6] * n
elif kind == "maxneg":
    v = [-10**6] * n
elif kind == "sorted":
    v = sorted(arr(n, -10**6, 10**6))
print(n, k)
print(*v)
