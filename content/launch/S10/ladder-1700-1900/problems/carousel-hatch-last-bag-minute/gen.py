import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


kind, n = A[1], A[2]
if kind == "small":
    L = rng.randint(1, 5)
    k = rng.randint(0, n)
    p = arr(n, 0, L - 1)
elif kind == "heap":
    # everything on one or two stops
    L = rng.randint(2, 6)
    k = rng.randint(1, n)
    a, b = rng.randint(0, L - 1), rng.randint(0, L - 1)
    p = [rng.choice([a, b]) for _ in range(n)]
elif kind == "pair":
    L = rng.randint(3, 6)
    k = 1
    p = [0] * (n // 2) + [1] * (n - n // 2)
elif kind == "one":
    L = 10**9
    k = rng.choice([0, 1, 10])
    p = [L - 1] * n
elif kind == "groups":
    L = 10**9
    stops = arr(50, 0, L - 1)
    k = n // 4
    p = [rng.choice(stops) for _ in range(n)]
elif kind == "distinct":
    L = 10**9
    k = 0
    p = rng.sample(range(L), n)
elif kind == "full":
    L = rng.choice([2, 7, 1000])
    k = n
    p = [L - 1] * n
else:
    L = rng.randint(10**5, 10**9)
    k = rng.randint(0, n // 2)
    p = [rng.randint(0, 100) for _ in range(n)]
print(n, L, k)
print(*p)
