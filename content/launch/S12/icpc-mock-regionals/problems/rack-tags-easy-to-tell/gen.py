import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, q, kind = A[1], A[2], A[3]
d = rng.randint(0, 3)
if kind == "small":
    a = arr(n, 1, 10)
elif kind == "zero":
    d = 0
    a = arr(n, 1, 4)
elif kind == "same":
    a = [5] * n
elif kind == "all":
    d = 100000
    a = arr(n, 1, 100000)
elif kind == "spread":
    d = rng.randint(0, 2)
    a = [1 + i * (100000 // n) for i in range(n)]
    rng.shuffle(a)
elif kind == "line":
    d = 1
    a = list(range(1, n + 1))
elif kind == "wide":
    d = rng.randint(0, 5)
    a = arr(n, 1, 100000)
elif kind == "edge":
    d = 7
    a = [rng.choice([1, 8, 16, 99993, 100000, 50000, 50007]) for _ in range(n)]
elif kind == "sparse":
    d = 1
    a = [2 * rng.randint(1, n) for _ in range(n)]
else:
    d = 0
    a = arr(n, 1, max(1, n // 2))
print(n, q, d)
print(*a)
for _ in range(q):
    if kind in ("spread", "sparse", "all", "same", "line"):
        l, r = rng.randint(1, max(1, n // 20)), rng.randint(n - n // 20, n)
        l, r = min(l, r), max(l, r)
    else:
        l, r = sorted((rng.randint(1, n), rng.randint(1, n)))
    print(l, r)
