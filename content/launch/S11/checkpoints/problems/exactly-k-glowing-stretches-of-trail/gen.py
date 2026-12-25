import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, mode, kind = A[1], A[2], A[3]
if mode == "one":
    a = b = 1
elif mode == "fixed":
    a = b = rng.randint(1, max(1, min(n, 4)))
elif mode == "long":
    a, b = max(1, n // 50), max(1, n // 5)
elif mode == "wide":
    a, b = 1, n
else:
    a = rng.randint(1, max(1, min(n, 4)))
    b = rng.randint(a, min(n, a + 4))
most = (n + 1) // (a + 1)
if mode == "impossible":
    k = min(n, most + 1)
elif mode == "full":
    k = max(1, most)
elif kind == "tied":
    k = max(1, most // 2)
else:
    k = rng.randint(1, max(1, most))
if kind == "tied":
    v = [rng.choice([0, 0, 1, -1]) for _ in range(n)]
elif kind == "bad":
    v = arr(n, -10000, -1)
elif kind == "good":
    v = arr(n, 1, 10000)
elif kind == "big":
    v = [10000 if i % 7 else -10000 for i in range(n)]
elif kind == "tiny":
    v = arr(n, -3, 3)
else:
    v = arr(n, -10000, 10000)
print(n, k, a, b)
print(*v)
