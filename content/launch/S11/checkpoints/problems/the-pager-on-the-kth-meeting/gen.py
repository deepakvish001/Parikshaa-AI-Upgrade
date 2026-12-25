import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


kind, n, length, k = A[1], A[2], A[3], A[4]
x = arr(n, 0, length - 1)
top = 10000
if kind == "small":
    v = arr(n, 0, 6)
elif kind == "two":
    v = [rng.choice([2, 5]) for _ in range(n)]
elif kind == "same":
    v = [rng.randint(0, 6)] * n
elif kind == "onefast":
    v = [3] * n
    v[rng.randrange(n)] = 4
elif kind == "stacked":
    x = [rng.choice([0, length - 1])] * n
    v = arr(n, 0, 8)
elif kind == "reverse":
    x = sorted(arr(n, 0, length - 1), reverse=True)
    v = sorted(arr(n, 0, 9))
elif kind == "slowgap":
    v = [10000] * n
    v[rng.randrange(n)] = 9999
elif kind == "near":
    v = arr(n, 9990, 10000)
else:
    v = arr(n, 0, top)
print(n, length, k)
print(*x)
print(*v)
