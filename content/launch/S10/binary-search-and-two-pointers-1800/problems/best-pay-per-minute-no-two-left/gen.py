import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
top = 10000
if kind == "random":
    w, t = arr(n, 1, top), arr(n, 1, top)
elif kind == "small":
    w, t = arr(n, 1, 6), arr(n, 1, 6)
elif kind == "equal":
    w, t = [rng.randint(1, top)] * n, [rng.randint(1, top)] * n
elif kind == "high":
    w, t = arr(n, top - 50, top), arr(n, 1, 2)
elif kind == "low":
    w, t = arr(n, 1, 3), arr(n, top - 50, top)
elif kind == "alternate":
    w = [top if i % 2 else 1 for i in range(n)]
    t = [1 if i % 2 else top for i in range(n)]
elif kind == "shift":
    w = [top if i % 2 == 0 else 1 for i in range(n)]
    t = [1 if i % 2 == 0 else top for i in range(n)]
elif kind == "rare":
    w, t = [1] * n, [rng.randint(5, 9) for _ in range(n)]
    for i in rng.sample(range(n), max(1, n // 5)):
        w[i], t[i] = rng.randint(20, 60), 1
else:
    w, t = arr(n, 1, 100), arr(n, 1, 3)
print(n)
print(*w)
print(*t)
