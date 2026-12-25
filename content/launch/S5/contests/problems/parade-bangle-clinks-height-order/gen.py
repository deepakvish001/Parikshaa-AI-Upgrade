import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
if kind == "reverse":
    h = [100000 - i for i in range(n)]
    b = [1000] * n
elif kind == "sorted":
    h = sorted(arr(n, 1, 100000))
    b = arr(n, 1, 1000)
elif kind == "same":
    h = [7] * n
    b = arr(n, 1, 1000)
elif kind == "two":
    h = arr(n, 1, 2)
    b = arr(n, 900, 1000)
elif kind == "few":
    h = arr(n, 1, 4)
    b = arr(n, 1, 9)
elif kind == "halves":
    h = [2] * (n // 2) + [1] * (n - n // 2)
    b = [1000] * n
elif kind == "nearly":
    h = sorted(arr(n, 1, 100000))
    for i in range(0, n - 1, 3):
        h[i], h[i + 1] = h[i + 1], h[i]
    b = arr(n, 1, 1000)
elif kind == "tall":
    h = [100000] + sorted(arr(n - 1, 1, 99999))
    b = [1000] + arr(n - 1, 500, 1000)
else:
    h = arr(n, 1, 20 if n <= 40 else 100000)
    b = arr(n, 1, 9 if n <= 40 else 1000)
print(n)
print(*h)
print(*b)
