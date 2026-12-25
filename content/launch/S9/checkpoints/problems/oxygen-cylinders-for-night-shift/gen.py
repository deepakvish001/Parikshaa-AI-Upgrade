import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
if n <= 14:
    g = rng.randint(1, max(1, n // 2))
    k = rng.randint(1, n)
    need = arr(n, 1, 9)
    if kind == "spikes":
        need = [rng.choice([1, 1, 1, 9]) for _ in range(n)]
        g = rng.randint(2, 3) if n >= 4 else 1
    elif kind == "equal":
        need = [5] * n
    elif kind == "one":
        k = 1
    elif kind == "gone":
        g = 1
    elif kind == "long":
        g = rng.randint(max(1, n // 3), n)
else:
    if kind == "max":
        need, k, g = [10**4] * n, rng.randint(2, 50), rng.randint(2, 100)
    elif kind == "spikes":
        need = [10**4 if rng.random() < 0.02 else 1 for _ in range(n)]
        g, k = rng.randint(20, 60), rng.randint(200, 1500)
    elif kind == "onek":
        need, k, g = arr(n, 1, 10**4), 1, 1
    elif kind == "wide":
        need, k, g = arr(n, 1, 10**4), 3, n // 7
    elif kind == "many":
        need, k, g = arr(n, 1, 10**4), n, rng.randint(2, 5)
    elif kind == "two":
        need, k, g = arr(n, 9000, 10**4), 2, 1
    elif kind == "waves":
        need = [10**4 if (i // 500) % 2 else rng.randint(1, 5) for i in range(n)]
        k, g = 40, 700
    else:
        g = rng.randint(1, 30)
        k = rng.randint(1, n // g)
        need = arr(n, 1, 10**4)
g = min(max(1, g), n)
k = min(max(1, k), n)
print(n, k, g)
print(*need)
