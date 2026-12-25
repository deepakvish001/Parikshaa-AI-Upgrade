import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


kind, n = A[1], A[2]
m = rng.randint(1, max(1, n - 1))
if kind == "small":
    w = arr(n, 1, 9)
elif kind == "two":
    w = [rng.choice([2, 20]) for _ in range(n)]
elif kind == "equal":
    w = [rng.randint(1, 9)] * n
elif kind == "one":
    w = arr(n, 1, 9)
    m = 1
elif kind == "spike":
    # light bags and a few huge ones: the answer is far below the heaviest bag
    w = arr(n, 1, 10)
    m = max(1, n // 3)
    for i in range(0, n, max(1, 2 * n // m)):
        w[i] = 10**6 - rng.randint(0, 9)
elif kind == "max":
    w = [10**6] * n
    m = rng.choice([1, 2, 3])
elif kind == "few":
    w = arr(n, 10**5, 10**6)
    m = rng.randint(1, 5)
else:
    w = arr(n, 1, 10**6)
    m = rng.randint(1, max(1, n // 10))
print(n, m)
print(*w)
