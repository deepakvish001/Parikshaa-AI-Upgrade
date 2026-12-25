import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


kind, n = A[1], A[2]
k = rng.randint(1, max(1, n - 1))
if kind == "small":
    a = arr(n, 0, 4)
elif kind == "full":
    k = n
    a = [rng.randint(0, 2)] * n
    if rng.random() < 0.5 and n > 1:
        a[0] += 1
elif kind == "share":
    n += n % 2
    k = 2 * rng.randint(1, max(1, n // 2 - 1))
    k = min(k, n)
    a = arr(n, 0, 4)
elif kind == "tight":
    k = max(1, n - 1)
    a = arr(n, 0, 4)
elif kind == "far":
    # one belt almost empty, k = n - 1: the final count is huge
    k = n - 1
    a = [10**8 - rng.randint(0, 3) for _ in range(n)]
    a[rng.randrange(n)] = 0
elif kind == "mid":
    k = n // 2 + 1
    a = arr(n, 0, 10**8)
elif kind == "even":
    k = n // 2
    a = arr(n, 0, 10**8)
    if sum(a) % 2:
        a[0] += 1 if a[0] < 10**8 else -1
elif kind == "one":
    k = 1
    a = arr(n, 0, 10**8)
else:
    a = arr(n, 0, 10**8)
print(n, k)
print(*a)
