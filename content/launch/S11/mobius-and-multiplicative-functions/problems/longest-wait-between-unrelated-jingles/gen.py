import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
if kind == "small":
    a = arr(n, 1, 12)
elif kind == "composite":
    a = [rng.choice([2, 3, 5, 6, 10, 15, 30]) for _ in range(n)]
elif kind == "middle":
    a = [6] * n
    i = rng.randrange(n)
    j = rng.randrange(n)
    a[i] = 25
    a[j] = 7
elif kind == "evens":
    a = [2 * rng.randint(1, 50000) for _ in range(n)]
elif kind == "near":
    a = [2 * rng.randint(1, 50000) for _ in range(n)]
    for i in range(1, n, 1000):
        a[i] = 3
        a[i - 1] = 2
elif kind == "rich":
    a = [rng.choice([30030, 39270, 43890, 46410, 51870]) for _ in range(n)]
elif kind == "inside":
    a = [30030] * n
    a[n // 7] = 17 * 19
    a[n - n // 5] = 23
else:
    a = arr(n, 1, 100000)
print(len(a))
print(*a)
