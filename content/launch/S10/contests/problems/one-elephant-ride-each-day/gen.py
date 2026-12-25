import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, d, v, kind = A[1], A[2], A[3], A[4]
if kind == "random":
    a = arr(n, 1, v)
elif kind == "equal":
    a = [rng.randint(1, v)] * n
elif kind == "full":
    a = [v] * n
elif kind == "up":
    a = sorted(arr(n, 1, v))
elif kind == "down":
    a = sorted(arr(n, 1, v), reverse=True)
elif kind == "alternate":
    a = [v - rng.randint(0, v // 10) if i % 2 else rng.randint(1, max(1, v // 10)) for i in range(n)]
elif kind == "few":
    a = arr(n, 1, max(1, v // 100))
    for _ in range(rng.randint(1, max(1, min(n, d + 1)))):
        a[rng.randrange(n)] = v - rng.randint(0, v // 20)
elif kind == "clump":
    # the long stretches sit next to each other, so one day can ride only one of them
    a = arr(n, 1, max(1, v // 100))
    size = min(n, max(2, d + 1))
    at = rng.randint(0, n - size)
    for i in range(at, at + size):
        a[i] = v - rng.randint(0, v // 20)
else:  # late
    a = arr(n, 1, max(1, v // 100))
    for i in range(n - max(1, n // 5), n):
        a[i] = rng.randint(v // 2, v)
print(n, max(1, min(n, d)))
print(*a)
