import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
if kind == "few":
    a = arr(n, 1, 3)
elif kind == "any":
    a = arr(n, 1, 1000000)
elif kind == "sorted":
    a = sorted(arr(n, 1, 1000000))
elif kind == "onedrop":
    a = [rng.randint(2, 5)] + sorted(arr(n - 1, 1, 6))
elif kind == "copies":
    a = [1000000] + sorted([rng.randint(1, 3) * 1000 for _ in range(n - 1)])
else:
    a = sorted(arr(n, 1, 1000000))
    a[0], a[1] = 1000000, 1
print(n)
print(*a)
