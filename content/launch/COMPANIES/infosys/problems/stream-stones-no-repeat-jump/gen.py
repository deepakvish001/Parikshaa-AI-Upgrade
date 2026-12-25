import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
big = 10**6
if kind == "random":
    t = arr(n, 0, 9)
elif kind == "holes":
    t = [-1 if rng.random() < 0.3 else rng.randint(0, 9) for _ in range(n)]
elif kind == "many":
    t = [-1 if rng.random() < 0.55 else rng.randint(0, 3) for _ in range(n)]
elif kind == "wide":
    t = arr(n, 0, big)
elif kind == "big":
    t = [big] * n
elif kind == "zero":
    t = [0] * n
elif kind == "open":
    t = [rng.randint(0, 5) for _ in range(n)]
elif kind == "cheapthird":
    t = [0 if (i + 1) % 3 == 0 else rng.randint(50, 60) for i in range(n)]
elif kind == "nocross":
    t = arr(n, 1, big)
    k = n // 2
    t[k:k + 3] = [-1] * len(t[k:k + 3])
else:
    t = [rng.randint(1, big) if (i + 1) % 4 else -1 for i in range(n)]
print(len(t))
print(*t)
