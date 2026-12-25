import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
big = 10**9
if kind == "small":
    k, m = rng.randint(1, 6), rng.randint(1, 4)
    a = arr(n, 0, 12)
elif kind == "zero":
    k, m = rng.randint(1, 5), rng.randint(1, 5)
    a = [rng.choice([0, k, m, k * m, 2 * k * m]) for _ in range(n)]
elif kind == "same":
    v = rng.randint(1, 6)
    k, m = 2 * v, rng.randint(1, 9)
    a = [v] * n
elif kind == "one":
    k, m = 1, 1
    a = arr(n, 0, big)
elif kind == "few":
    k, m = rng.randint(3, 9), rng.randint(2, 6)
    base = arr(4, 0, 100)
    a = [rng.choice(base) for _ in range(n)]
elif kind == "mirror":
    k, m = 10**9, 2
    a = []
    for _ in range(n):
        x = rng.randint(1, 50)
        a.append(rng.choice([x, k - x]))
else:
    k, m = rng.randint(10**8, big), rng.randint(10**8, big)
    a = arr(n, 0, big)
print(n, k, m)
print(*a)
