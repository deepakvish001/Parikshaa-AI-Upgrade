import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
big = 10**7
if kind == "small":
    w, k = arr(n, 1, 9), rng.randint(1, n)
elif kind == "two":
    w, k = [rng.choice([1, 8]) for _ in range(n)], rng.randint(1, max(1, n // 2))
elif kind == "same":
    w, k = [rng.randint(1, 9)] * n, rng.randint(1, n)
elif kind == "sorted":
    w, k = sorted(arr(n, 1, 30)), rng.randint(1, max(1, n // 2))
elif kind == "spikes":
    w, k = [50 if rng.random() < 0.3 else rng.randint(1, 3) for _ in range(n)], rng.randint(1, max(1, n // 2))
elif kind == "big":
    w, k = arr(n, big // 2, big), rng.randint(1, 50)
elif kind == "big_one":
    w, k = [big] * n, 1
elif kind == "big_few":
    w, k = arr(n, big - 1000, big), rng.randint(2, 5)
elif kind == "mid":
    w, k = arr(n, 1, big), n // 3
elif kind == "half":
    w, k = arr(n, 1, big), n - 1
else:
    w, k = sorted(arr(n, 1, big), reverse=True), rng.randint(1, 100)
print(n, k)
print(*w)
