import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
if kind == "small":
    a = arr(n, 0, 7)
    w = arr(n - 1, 0, 4)
elif kind == "free":
    a = arr(n, 0, 6)
    w = [0] * (n - 1)
elif kind == "one":
    a = [0] * n
    a[rng.randrange(n)] = rng.randint(5, 30)
    w = arr(n - 1, 0, 3)
elif kind == "two":
    a = [rng.choice([0, 8]) for _ in range(n)]
    w = [rng.choice([0, 1, 9]) for _ in range(n - 1)]
elif kind == "right":
    a = [0] * (n - 1) + [rng.randint(5, 30)]
    w = arr(n - 1, 0, 2)
elif kind == "rand":
    a = arr(n, 0, 10**9)
    w = arr(n - 1, 0, 10**6)
elif kind == "lossy":
    a = arr(n, 0, 10**9)
    w = arr(n - 1, 0, 10**9)
elif kind == "lastrich":
    a = [0] * (n - 1) + [10**9]
    w = [10**9] * (n - 1)
elif kind == "firstrich":
    a = [10**9] + [0] * (n - 1)
    w = [rng.randint(0, 5) for _ in range(n - 1)]
elif kind == "debt":
    a = [0] * (n // 2) + [10**9] * (n - n // 2)
    w = [10**9 if i % 2 else 999999999 for i in range(n - 1)]
elif kind == "flat":
    a = [10**9] * n
    w = [10**9] * (n - 1)
else:  # one poor station in the middle of rich ones
    a = [10**9] * n
    a[n // 2] = 0
    w = arr(n - 1, 0, 1000)
print(n)
print(*a)
if n > 1:
    print(*w)
