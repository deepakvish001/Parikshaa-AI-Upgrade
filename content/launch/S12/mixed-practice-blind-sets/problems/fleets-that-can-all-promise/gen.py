import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, mode = A[1], A[2]
if mode == "two":
    a = arr(n, 1, 2)
elif mode == "small":
    a = arr(n, 1, 9)
elif mode == "huge":
    a = arr(n, 1, 10**9)
elif mode == "same":
    a = [rng.randint(1, 10**9)] * n
elif mode == "up":
    a = sorted(arr(n, 1, 10**9))
elif mode == "down":
    a = sorted(arr(n, 1, 10**9), reverse=True)
elif mode == "front":
    a = [10**9 - i for i in range(n // 2)] + arr(n - n // 2, 1, 100)
elif mode == "back":
    a = arr(n - n // 2, 1, 100) + [10**9 - i for i in range(n // 2)]
else:
    a = []
    while len(a) < n:
        a += [rng.choice([1, 100])] * rng.randint(1, 4)
    a = a[:n]
low = rng.randint(1, max(1, min(n, rng.choice([2, 3, 5, n]))))
if A[3] == "one":
    k, low = 1, rng.randint(1, n)
elif A[3] == "tight":
    k = n // low
elif A[3] == "none":
    low = min(n, max(2, low))
    k = n // low + 1
    k = min(k, n)
elif A[3] == "many":
    low = rng.randint(1, 3)
    k = max(1, (n // low) // 2)
else:
    k = rng.randint(1, max(1, n // low))
print(n, k, low)
print(*a)
