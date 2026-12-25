import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
hi = A[3]
if kind == "random":
    a = arr(n, 0, hi)
elif kind == "equal":
    a = [hi] * n
elif kind == "zeros":
    a = arr(n, 0, 0)
    for _ in range(max(1, n // 6)):
        a[rng.randrange(n)] = rng.randint(1, hi)
elif kind == "bits":
    a = [rng.choice([0, 1, 2, 4, 8, 16]) for _ in range(n)]
elif kind == "rise":
    a = [min(hi, i + 1) for i in range(n)]
elif kind == "fall":
    a = [min(hi, n - i) for i in range(n)]
else:
    a = [0] * n
    for p in range(0, n, max(1, hi)):
        a[p] = hi
print(n)
print(*a)
